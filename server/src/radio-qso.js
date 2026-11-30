export function normalizeCallsign(value) {
  return String(value || '').trim().toUpperCase()
}

export function validCallsign(value) {
  return /^[A-Z0-9/]{3,20}$/.test(value) && /[A-Z]/.test(value) && /[0-9]/.test(value)
}

export function parseOptionalPower(value, field) {
  if (value === '' || value === null || value === undefined) return null
  const number = Number(value)
  if (!Number.isFinite(number) || number < 0 || number > 1000000) throw new Error(`${field} must be between 0 and 1,000,000 W.`)
  return number
}

export function validateQsoPayload(body, profile) {
  const remoteCallsign = normalizeCallsign(body?.remoteCallsign)
  if (!validCallsign(remoteCallsign)) throw new Error('Invalid remote callsign.')
  const date = String(body?.date || '')
  const time = String(body?.time || '')
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error('Invalid QSO date.')
  const parsedDate = new Date(`${date}T00:00:00Z`)
  if (Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0,10) !== date) throw new Error('Invalid QSO date.')
  if (!/^\d{2}:\d{2}(:\d{2})?$/.test(time)) throw new Error('Invalid QSO time.')
  const [hour, minute, second = '0'] = time.split(':').map(Number)
  if (hour > 23 || minute > 59 || second > 59) throw new Error('Invalid QSO time.')
  const frequencyMHz = Number(body?.frequencyMHz)
  if (!Number.isFinite(frequencyMHz) || frequencyMHz <= 0 || frequencyMHz > 1000000) throw new Error('Invalid frequency.')
  const mode = String(body?.mode || '').trim().toUpperCase()
  if (!/^[A-Z0-9+/_ -]{1,20}$/.test(mode)) throw new Error('Invalid mode.')
  const text = (value, max, field) => {
    const out = String(value || '').trim()
    if (out.length > max) throw new Error(`${field} is too long.`)
    return out
  }
  return {
    myCallsign: profile.callsign,
    remoteCallsign,
    date,
    time: time.length === 5 ? `${time}:00` : time,
    frequencyMHz,
    mode,
    rstSent: text(body?.rstSent, 12, 'RST sent'),
    rstReceived: text(body?.rstReceived, 12, 'RST received'),
    powerSentW: parseOptionalPower(body?.powerSentW, 'Power sent'),
    powerReceivedW: parseOptionalPower(body?.powerReceivedW, 'Power received'),
    qth: text(body?.qth, 120, 'QTH'),
    rig: text(body?.rig, 120, 'Rig'),
    antenna: text(body?.antenna, 160, 'Antenna'),
    notes: text(body?.notes, 1000, 'Notes'),
    qslRequested: Boolean(body?.qslRequested),
    qslSent: Boolean(body?.qslSent),
    qslReceived: Boolean(body?.qslReceived),
  }
}
