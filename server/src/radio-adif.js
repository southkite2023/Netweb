import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto'
import { validateQsoPayload } from './radio-qso.js'

// ADIF 3.1.8: https://www.adif.org/318/ADIF_318.htm
// ADI uses ASCII, length-delimited fields, UTC dates/times and MHz frequencies.
export const MAX_ADIF_BYTES = 512 * 1024
export const MAX_ADIF_RECORDS = 500
const MAX_EXPORT = 10000
const HOUR = 3600000
// ADIF 3.1.8 released mode/submode tables (2026-10-12); see docs/RADIO-ADIF.md.
const MODES = new Set('AM ARDOP ATV CHIP CLO CONTESTI CW DIGITALVOICE DOMINO DYNAMIC FAX FM FSK441 FSK FT8 HELL ISCAT JT4 JT6M JT9 JT44 JT65 MFSK MSK144 MTONE MT63 OFDM OLIVIA OPERA PAC PAX PKT PSK PSK2K Q15 QRA64 ROS RTTY RTTYM SSB SSTV T10 THOR THRB TOR V4 VOI WINMOR WSPR'.split(' '))
const SUBMODES = Object.fromEntries(Object.entries({
  CHIP: "CHIP64,CHIP128",
  CW: "PCW",
  DIGITALVOICE: "C4FM,DMR,DSTAR,FREEDV,M17",
  DOMINO: "DOM-M,DOM4,DOM5,DOM8,DOM11,DOM16,DOM22,DOM44,DOM88,DOMINOEX,DOMINOF",
  DYNAMIC: "FREEDATA,VARA HF,VARA SATELLITE,VARA FM 1200,VARA FM 9600",
  FSK: "SCAMP_FAST,SCAMP_SLOW,SCAMP_VSLOW",
  HELL: "FMHELL,FSKH105,FSKH245,FSKHELL,HELL80,HELLX5,HELLX9,HFSK,PSKHELL,SLOWHELL",
  ISCAT: "ISCAT-A,ISCAT-B",
  JT4: "JT4A,JT4B,JT4C,JT4D,JT4E,JT4F,JT4G",
  JT65: "JT65A,JT65B,JT65B2,JT65C,JT65C2",
  JT9: "JT9-1,JT9-2,JT9-5,JT9-10,JT9-30,JT9A,JT9B,JT9C,JT9D,JT9E,JT9E FAST,JT9F,JT9F FAST,JT9G,JT9G FAST,JT9H,JT9H FAST",
  MFSK: "FSQCALL,FST4,FST4W,FT2,FT4,JS8,JTMS,JTTY,MFSK4,MFSK8,MFSK11,MFSK16,MFSK22,MFSK31,MFSK32,MFSK64,MFSK64L,MFSK128,MFSK128L,Q65",
  MTONE: "SCAMP_OO,SCAMP_OO_SLW",
  OFDM: "RIBBIT_PIX,RIBBIT_SMS",
  OLIVIA: "OLIVIA 4/125,OLIVIA 4/250,OLIVIA 8/250,OLIVIA 8/500,OLIVIA 16/500,OLIVIA 16/1000,OLIVIA 32/1000",
  OPERA: "OPERA-BEACON,OPERA-QSO",
  PAC: "PAC2,PAC3,PAC4",
  PAX: "PAX2",
  PSK: "8PSK125,8PSK125F,8PSK125FL,8PSK250,8PSK250F,8PSK250FL,8PSK500,8PSK500F,8PSK1000,8PSK1000F,8PSK1200F,FSK31,PSK10,PSK31,PSK63,PSK63F,PSK63RC10,PSK63RC20,PSK63RC32,PSK63RC4,PSK63RC5,PSK125,PSK125RC10,PSK125RC12,PSK125RC16,PSK125RC4,PSK125RC5,PSK250,PSK250RC2,PSK250RC3,PSK250RC5,PSK250RC6,PSK250RC7,PSK500,PSK500RC2,PSK500RC3,PSK500RC4,PSK800RC2,PSK1000,PSK1000RC2,PSKAM10,PSKAM31,PSKAM50,PSKFEC31,QPSK31,QPSK63,QPSK125,QPSK250,QPSK500,SIM31",
  QRA64: "QRA64A,QRA64B,QRA64C,QRA64D,QRA64E",
  ROS: "ROS-EME,ROS-HF,ROS-MF",
  RTTY: "ASCI",
  SSB: "LSB,USB",
  THOR: "THOR-M,THOR4,THOR5,THOR8,THOR11,THOR16,THOR22,THOR25X4,THOR50X1,THOR50X2,THOR100",
  THRB: "THRBX,THRBX1,THRBX2,THRBX4,THROB1,THROB2,THROB4",
  TOR: "AMTORFEC,GTOR,NAVTEX,SITORB",
}).flatMap(([mode, names]) => names.split(',').map(name => [name, mode])))
const TEXT_FIELDS = { MY_CITY: 'qth', MY_RIG: 'rig', MY_ANTENNA: 'antenna', NOTES: 'notes' }
const USED = new Set(['CALL', 'STATION_CALLSIGN', 'QSO_DATE', 'TIME_ON', 'FREQ', 'MODE', 'SUBMODE', 'RST_SENT', 'RST_RCVD', 'TX_PWR', 'RX_PWR', 'QSL_SENT', 'QSL_RCVD', 'APP_YUASHIE_TEXT', 'APP_YUASHIE_MODE', 'APP_YUASHIE_QSL_REQUESTED', ...Object.keys(TEXT_FIELDS)])

function fail(message, statusCode = 400) { throw Object.assign(new Error(message), { statusCode }) }

export function parseAdi(content) {
  if (typeof content !== 'string' || !content.trim()) fail('Choose a non-empty ADI file.')
  if (Buffer.byteLength(content, 'utf8') > MAX_ADIF_BYTES) fail('ADI files must be at most 512 KiB.', 413)
  content = content.replace(/^\uFEFF/, '')
  if (/[^\x20-\x7e\r\n\t]/.test(content)) fail('ADI requires ASCII text. Export an ASCII .adi file from your logger; ADX is not supported.')
  if (/^\s*<\?xml|^\s*<ADX[\s>]/i.test(content)) fail('ADX is not supported. Choose an ADI (.adi or .adif) file.')
  const records = []
  let fields = Object.create(null), errors = [], cursor = 0, headerSeen = false, count = 0
  while (cursor < content.length) {
    const start = content.indexOf('<', cursor)
    if (start === -1) break
    const end = content.indexOf('>', start + 1)
    if (end === -1 || end - start > 100) fail('Malformed ADI field tag.')
    const tag = content.slice(start + 1, end)
    cursor = end + 1
    if (/^EOH$/i.test(tag)) {
      if (headerSeen || records.length) fail('Unexpected ADI header marker.')
      headerSeen = true; fields = Object.create(null); errors = []; count = 0
      continue
    }
    if (/^EOR$/i.test(tag)) {
      records.push({ fields, errors })
      if (records.length > MAX_ADIF_RECORDS) fail('Import at most 500 contacts per file.', 413)
      fields = Object.create(null); errors = []; count = 0
      continue
    }
    const match = /^([A-Z][A-Z0-9_]{0,63}):(\d{1,8})(?::[A-Z])?$/i.exec(tag)
    if (!match) fail('Malformed ADI field tag or length.')
    const name = match[1].toUpperCase(), length = Number(match[2])
    if (cursor + length > content.length) fail(`Truncated ADI field: ${name}.`)
    if (++count > 300) fail('Too many fields in an ADI record.')
    if (Object.hasOwn(fields, name)) errors.push(`Repeated field: ${name}.`)
    fields[name] = content.slice(cursor, cursor + length)
    cursor += length
  }
  if (Object.keys(fields).length) fail('The final ADI record is missing <EOR>.')
  if (!records.length) fail('No contacts found in this ADI file.')
  return records
}

function utcToBjt(date, time) {
  if (!/^\d{8}$/.test(date) || Number(date.slice(0, 4)) < 1930 || !/^\d{4}(\d{2})?$/.test(time)) fail('QSO_DATE and TIME_ON must be valid UTC date/time fields.')
  const day = `${date.slice(0,4)}-${date.slice(4,6)}-${date.slice(6,8)}`
  const clock = `${time.slice(0,2)}:${time.slice(2,4)}:${time.slice(4,6) || '00'}`
  const utc = new Date(`${day}T${clock}Z`)
  if (!Number.isFinite(utc.getTime()) || utc.toISOString().slice(0,19) !== `${day}T${clock}`) fail('Invalid UTC contact date or time.')
  const bjt = new Date(utc.getTime() + 8 * HOUR).toISOString()
  if (bjt.length !== 24) fail('Contact date is out of range.')
  return { date: bjt.slice(0,10), time: bjt.slice(11,19) }
}

function decimal(value, field, scale, optional = false) {
  if (optional && (value === undefined || value === '')) return null
  if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(value || '')) fail(`${field} must be a decimal number${field === 'FREQ' ? ' in MHz (BAND alone is insufficient)' : ''}.`)
  const number = Number(value)
  if (!Number.isFinite(number) || number > 1000000 || number < 0 || (field === 'FREQ' && (number === 0 || number === 1000000))) fail(`${field} is out of range.`)
  const fractional = (String(value).split('.')[1] || '').replace(/0+$/, '')
  if (fractional.length > scale) fail(`${field} exceeds the supported precision (${scale} decimal places).`)
  return number
}

function textExtension(value) {
  if (!value) return {}
  if (value.length > 16000 || !/^[A-Za-z0-9+/]*={0,2}$/.test(value)) fail('Invalid Yuashie text extension.')
  let decoded
  try {
    const buffer = Buffer.from(value, 'base64')
    if (buffer.toString('base64') !== value) fail('Invalid Yuashie text extension.')
    decoded = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(buffer))
  } catch { fail('Invalid Yuashie text extension.') }
  if (!decoded || Array.isArray(decoded) || typeof decoded !== 'object' || Object.entries(decoded).some(([key, value]) => !Object.values(TEXT_FIELDS).includes(key) || typeof value !== 'string')) fail('Invalid Yuashie text extension.')
  return decoded
}

export function normalizeAdi(record, profile) {
  const f = record.fields
  if (record.errors.length) fail(record.errors.join(' '))
  if (f.STATION_CALLSIGN && f.STATION_CALLSIGN.trim().toUpperCase() !== profile.callsign) fail('STATION_CALLSIGN does not match your bound callsign.')
  const warnings = []
  const ignored = Object.keys(f).filter(key => !USED.has(key))
  if (ignored.length) warnings.push(`Unsupported fields omitted: ${ignored.join(', ')}.`)
  const standardMode = (f.MODE || '').trim().toUpperCase(), submode = (f.SUBMODE || '').trim().toUpperCase()
  const mode = (f.APP_YUASHIE_MODE || submode || standardMode).trim().toUpperCase()
  if (submode && SUBMODES[submode] && SUBMODES[submode] !== standardMode) fail('MODE and SUBMODE disagree.')
  const text = Object.fromEntries(Object.entries(TEXT_FIELDS).map(([field, property]) => [property, f[field] || '']))
  Object.assign(text, textExtension(f.APP_YUASHIE_TEXT))
  for (const [key, value] of Object.entries(text)) if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value)) fail(`Invalid control characters in ${key}.`)
  for (const name of ['RST_SENT','RST_RCVD']) if (/[^\x20-\x7e]/.test(f[name] || '')) fail(`Invalid characters in ${name}.`)
  const sent = (f.QSL_SENT || 'N').toUpperCase(), received = (f.QSL_RCVD || 'N').toUpperCase()
  if (!['Y','N','R','Q','I'].includes(sent) || !['Y','N','R','I','V'].includes(received)) fail('Invalid QSL status.')
  if (['Q','I'].includes(sent) || ['I','V'].includes(received)) warnings.push('Detailed QSL states are reduced to sent/received/requested flags.')
  if (f.APP_YUASHIE_QSL_REQUESTED && !['Y','N'].includes(f.APP_YUASHIE_QSL_REQUESTED.toUpperCase())) fail('Invalid QSL requested flag.')
  const item = validateQsoPayload({
    remoteCallsign: f.CALL, ...utcToBjt(f.QSO_DATE || '', f.TIME_ON || ''),
    frequencyMHz: decimal(f.FREQ, 'FREQ', 6), mode: mode === 'DSTAR' ? 'D-STAR' : mode,
    rstSent: f.RST_SENT, rstReceived: f.RST_RCVD,
    powerSentW: decimal(f.TX_PWR, 'TX_PWR', 2, true), powerReceivedW: decimal(f.RX_PWR, 'RX_PWR', 2, true),
    ...text, qslSent: sent === 'Y', qslReceived: ['Y','V'].includes(received),
    qslRequested: f.APP_YUASHIE_QSL_REQUESTED ? f.APP_YUASHIE_QSL_REQUESTED.toUpperCase() === 'Y' : sent === 'R' || received === 'R',
  }, profile)
  return { item, warnings }
}

function key(item) { return JSON.stringify([item.myCallsign, item.remoteCallsign, item.date, item.time, Number(item.frequencyMHz), item.mode]) }
function rowItem(row) { return { myCallsign: row.my_callsign, remoteCallsign: row.remote_callsign, date: row.date, time: row.qso_time, frequencyMHz: Number(row.frequency_mhz), mode: row.mode } }

async function preview(db, userId, content, profile) {
  const entries = parseAdi(content).map((record, i) => {
    try { return { number: i + 1, status: 'ready', ...normalizeAdi(record, profile) } }
    catch (error) { return { number: i + 1, status: 'invalid', error: error.message } }
  })
  const candidates = entries.filter(entry => entry.item).map(entry => entry.item)
  const { rows } = await db.query(`SELECT DISTINCT q.my_callsign,q.remote_callsign,q.qso_date::text AS date,q.qso_time::text,q.frequency_mhz,q.mode
    FROM qso_logs q JOIN jsonb_to_recordset($2::jsonb) AS i("myCallsign" text,"remoteCallsign" text,date date,time time,"frequencyMHz" numeric,mode text)
    ON q.my_callsign=i."myCallsign" AND q.remote_callsign=i."remoteCallsign" AND q.qso_date=i.date AND q.qso_time=i.time AND q.frequency_mhz=i."frequencyMHz" AND q.mode=i.mode
    WHERE q.user_id=$1`, [userId, JSON.stringify(candidates)])
  const seen = new Set(rows.map(row => key(rowItem(row))))
  for (const entry of entries) if (entry.item) {
    const id = key(entry.item)
    if (seen.has(id)) entry.status = 'duplicate'
    seen.add(id)
  }
  return { entries, total: entries.length, ready: entries.filter(x => x.status === 'ready').length, duplicate: entries.filter(x => x.status === 'duplicate').length, invalid: entries.filter(x => x.status === 'invalid').length }
}

function field(name, value, type = '') {
  const text = String(value ?? '')
  return text ? `<${name}:${text.length}${type ? `:${type}` : ''}>${text}` : ''
}

export function exportAdi(rows) {
  let extensions = 0
  const records = rows.map(row => {
    const utc = new Date(`${row.date}T${String(row.qso_time).slice(0,8)}+08:00`)
    if (!Number.isFinite(utc.getTime()) || utc.getUTCFullYear() < 1930) fail('A contact date cannot be represented in ADIF. Correct it before exporting.', 409)
    const iso = utc.toISOString(), mode = row.mode === 'D-STAR' ? 'DSTAR' : row.mode
    const parts = [field('STATION_CALLSIGN', row.my_callsign), field('CALL', row.remote_callsign), field('QSO_DATE', iso.slice(0,10).replaceAll('-', '')), field('TIME_ON', iso.slice(11,19).replaceAll(':', '')), field('FREQ', Number(row.frequency_mhz)), field('RST_SENT', row.rst_sent), field('RST_RCVD', row.rst_received), field('TX_PWR', row.power_sent_w), field('RX_PWR', row.power_received_w)]
    if (SUBMODES[mode]) parts.push(field('MODE', SUBMODES[mode]), field('SUBMODE', mode))
    else if (MODES.has(mode)) parts.push(field('MODE', mode))
    else { parts.push(field('APP_YUASHIE_MODE', mode, 'S')); extensions++ }
    const extra = {}
    for (const [name, property] of Object.entries(TEXT_FIELDS)) {
      const value = row[property] || ''
      if (!value) continue
      if (/^[\x20-\x7e\r\n]*$/.test(value) && (name === 'NOTES' || !/[\r\n]/.test(value))) {
        const standardValue = value.replace(/\r?\n/g, '\r\n')
        parts.push(field(name, standardValue))
        // Keep standard ADI line endings without changing our own note on reimport.
        if (standardValue !== value) extra[property] = value
      }
      else extra[property] = value
    }
    if (Object.keys(extra).length) { parts.push(field('APP_YUASHIE_TEXT', Buffer.from(JSON.stringify(extra)).toString('base64'), 'S')); extensions++ }
    parts.push(field('QSL_SENT', row.qsl_sent ? 'Y' : 'N'), field('QSL_RCVD', row.qsl_received ? 'Y' : 'N'), field('APP_YUASHIE_QSL_REQUESTED', row.qsl_requested ? 'Y' : 'N', 'B'))
    const record = `${parts.filter(Boolean).join(' ')} <EOR>`
    if (/[^\x20-\x7e\r\n]/.test(record)) fail('A signal report contains unsupported characters. Correct it before exporting ADI.', 409)
    return record
  })
  return { content: `Yuashie Radio - UTC contacts\r\n<ADIF_VER:5>3.1.8 <PROGRAMID:7>YUASHIE <EOH>\r\n${records.join('\r\n')}\r\n`, extensions }
}

export function registerRadioAdif(app, { pool, requireUser, now = Date.now }) {
  const secret = randomBytes(32)
  const signature = value => createHmac('sha256', secret).update(value).digest('base64url')
  const hash = content => createHash('sha256').update(content).digest('hex')
  const tokenFor = (user, profile, content, result) => {
    const payload = Buffer.from(JSON.stringify({ user: String(user.id), callsign: profile.callsign, hash: hash(content), approved: result.entries.filter(x => x.status === 'ready').map(x => x.number), expires: now() + 15 * 60 * 1000 })).toString('base64url')
    return `${payload}.${signature(payload)}`
  }
  const verify = (token, user, profile, content) => {
    if (typeof token !== 'string' || token.length > 4000) return false
    const [payload, mac, rest] = token.split('.')
    if (rest || !/^[A-Za-z0-9_-]{43}$/.test(mac || '') || !timingSafeEqual(Buffer.from(mac), Buffer.from(signature(payload)))) return false
    try { const data = JSON.parse(Buffer.from(payload, 'base64url')); return data.user === String(user.id) && data.callsign === profile.callsign && data.hash === hash(content) && data.expires > now() ? data : false }
    catch { return false }
  }
  const options = { bodyLimit: 3 * 1024 * 1024, config: { rateLimit: { max: 30, timeWindow: '1 hour' } } }
  for (const confirm of [false, true]) app.post(`/api/radio/adif/${confirm ? 'import' : 'preview'}`, options, async (req, reply) => {
    reply.header('Cache-Control', 'no-store')
    const user = await requireUser(req, reply)
    if (!user) return
    const content = req.body?.content
    if (typeof content !== 'string' || Buffer.byteLength(content) > MAX_ADIF_BYTES) return reply.code(413).send({ message: 'Choose an ADI file of at most 512 KiB.' })
    const db = confirm ? await pool.connect() : pool
    try {
      if (confirm) await db.query('BEGIN')
      const { rows } = await db.query(`SELECT callsign FROM radio_profiles WHERE user_id=$1${confirm ? ' FOR UPDATE' : ''}`, [user.id])
      if (!rows[0]) fail('Bind your callsign before importing contacts.', 409)
      const approval = confirm && verify(req.body?.previewToken, user, rows[0], content)
      if (confirm && (req.body?.confirm !== true || !approval)) fail('Preview this file again before confirming the import.', 409)
      const result = await preview(db, user.id, content, rows[0])
      if (!confirm) return { ...result, previewToken: tokenFor(user, rows[0], content, result) }
      // A duplicate deleted after preview must not turn into an unapproved import.
      for (const entry of result.entries) if (entry.status === 'ready' && !approval.approved.includes(entry.number)) { entry.status = 'duplicate'; result.ready--; result.duplicate++ }
      for (const { item } of result.entries.filter(entry => entry.status === 'ready')) await db.query(`INSERT INTO qso_logs(user_id,my_callsign,remote_callsign,qso_date,qso_time,frequency_mhz,mode,rst_sent,rst_received,power_sent_w,power_received_w,qth,rig,antenna,notes,qsl_requested,qsl_sent,qsl_received)
        VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18)`, [user.id,item.myCallsign,item.remoteCallsign,item.date,item.time,item.frequencyMHz,item.mode,item.rstSent,item.rstReceived,item.powerSentW,item.powerReceivedW,item.qth,item.rig,item.antenna,item.notes,item.qslRequested,item.qslSent,item.qslReceived])
      await db.query('COMMIT')
      return { imported: result.ready, duplicate: result.duplicate, invalid: result.invalid }
    } catch (error) {
      if (confirm) await db.query('ROLLBACK')
      if (error.statusCode) return reply.code(error.statusCode).send({ message: error.message })
      throw error
    } finally { if (confirm) db.release() }
  })
  app.get('/api/radio/adif/export', { config: { rateLimit: { max: 15, timeWindow: '1 hour' } } }, async (req, reply) => {
    reply.header('Cache-Control', 'no-store')
    const user = await requireUser(req, reply)
    if (!user) return
    const { rows } = await pool.query('SELECT *,qso_date::text AS date FROM qso_logs WHERE user_id=$1 ORDER BY qso_date,qso_time,id LIMIT $2', [user.id, MAX_EXPORT + 1])
    if (rows.length > MAX_EXPORT) return reply.code(413).send({ message: 'Export supports at most 10,000 contacts. No partial file was generated.' })
    try { return { ...exportAdi(rows), count: rows.length, filename: `yuashie-radio-${new Date(now()).toISOString().slice(0,10)}.adi` } }
    catch (error) { if (error.statusCode) return reply.code(error.statusCode).send({ message: error.message }); throw error }
  })
}
