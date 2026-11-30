import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import Fastify from 'fastify'
import { PGlite } from '@electric-sql/pglite'
import { exportAdi, normalizeAdi, parseAdi, registerRadioAdif, MAX_ADIF_BYTES } from '../src/radio-adif.js'

const tag = (name, value) => `<${name}:${String(value).length}>${value}`
const contact = (fields = {}) => Object.entries({ CALL:'JA1ABC', QSO_DATE:'20261231', TIME_ON:'235959', FREQ:'14.074000', MODE:'MFSK', SUBMODE:'FT4', ...fields }).map(([k,v])=>tag(k,v)).join(' ')+' <EOR>\r\n'
const own = { callsign:'BG8ABC' }
const parseOne = text => normalizeAdi(parseAdi(text)[0], own).item

test('ADI parses headerless/header files, case, types, leading-zero lengths and embedded markers', () => {
  const text = 'Logger header\r\n<ADIF_VER:5>3.1.8 <EOH>\r\n'+contact({ NOTES:'literal <EOR> inside this note' })
  const item = parseOne(text)
  assert.equal(item.notes,'literal <EOR> inside this note')
  assert.equal(item.date,'2027-01-01'); assert.equal(item.time,'07:59:59'); assert.equal(item.mode,'FT4')
  const lowercase = contact({ TIME_ON:'0001', NOTES:'' }).replace('<CALL:6>', '<call:006:S>')
  assert.equal(parseOne(lowercase).time,'08:01:00')
  assert.equal(parseAdi('\uFEFF'+text).length,1)
})

test('malformed, unbounded and ambiguous records cannot become valid contacts', () => {
  for (const text of ['<CALL:100>JA1ABC', contact().replace('<EOR>', ''), '<CALL:x>JA1ABC<EOR>', '<ADX><RECORDS/></ADX>', '你好']) assert.throws(()=>parseAdi(text))
  assert.throws(()=>parseAdi('x'.repeat(MAX_ADIF_BYTES+1)), /512 KiB/)
  assert.throws(()=>parseAdi(contact().repeat(501)), /500 contacts/)
  assert.throws(()=>parseOne(tag('CALL','W1AW')+contact()), /Repeated field/)
  assert.throws(()=>parseOne(contact({RST_SENT:'59\t59'})), /Invalid characters/)
  for (const fields of [{QSO_DATE:'20260230'}, {TIME_ON:'240000'}, {TIME_ON:'125960'}, {QSO_DATE:'19291231'}, {STATION_CALLSIGN:'BG8OTHER'}, {FREQ:'0'}, {FREQ:'14.1234567'}, {FREQ:'',BAND:'20m'}, {MODE:'SSB',SUBMODE:'FT4'}, {TX_PWR:'NaN'}, {CALL:'<script>'}, {QSL_SENT:'X'}, {NOTES:'a'.repeat(1001)}]) assert.throws(()=>parseOne(contact(fields)), JSON.stringify(fields))
  const unknown = normalizeAdi(parseAdi(contact({ QTH:'Remote city', RIG:'Their rig', NAME:'Their name' }))[0],own)
  assert.equal(unknown.item.qth,'') // Do not put remote QTH/equipment in own station fields.
  assert.match(unknown.warnings.join(' '),/QTH, RIG, NAME/)
})

test('ASCII export preserves UTC seconds, MHz precision, Unicode station text and metadata on reimport', () => {
  const row = { my_callsign:'BG8ABC',remote_callsign:'JA1ABC',date:'2027-01-01',qso_time:'00:00:01',frequency_mhz:'14.123456',mode:'D-STAR',rst_sent:'59',rst_received:'59',power_sent_w:'0',power_received_w:'50.25',qth:'成都',rig:'电台 📻',antenna:'Wire',notes:'中文备注\nsecond line <EOR>',qsl_requested:true,qsl_sent:false,qsl_received:true }
  const out = exportAdi([row])
  assert.match(out.content,/<QSO_DATE:8>20261231/); assert.match(out.content,/<TIME_ON:6>160001/)
  assert.match(out.content,/<MODE:12>DIGITALVOICE <SUBMODE:5>DSTAR/)
  assert.match(out.content,/<APP_YUASHIE_TEXT:/); assert.doesNotMatch(out.content,/[^\x20-\x7e\r\n]/)
  const item = parseOne(out.content)
  assert.equal(item.date,row.date); assert.equal(item.time,row.qso_time); assert.equal(item.frequencyMHz,14.123456)
  for(const field of ['qth','rig','antenna','notes']) assert.equal(item[field],row[field])
  assert.equal(item.powerSentW,0); assert.equal(item.qslRequested,true); assert.equal(item.qslSent,false); assert.equal(item.qslReceived,true); assert.equal(item.mode,'D-STAR')
  const custom = exportAdi([{...row,mode:'MYMODE'}]); assert.equal(parseOne(custom.content).mode,'MYMODE')
  assert.throws(()=>parseOne(contact({APP_YUASHIE_TEXT:Buffer.from('{"userId":2}').toString('base64')})),/Invalid Yuashie/)
})

test('ADIF decimal notation accepts omitted zeros while rejecting signs, locale and exponent formats', () => {
  const item = parseOne(contact({ FREQ:'.472', TX_PWR:'.5', RX_PWR:'010.' }))
  assert.equal(item.frequencyMHz,0.472)
  assert.equal(item.powerSentW,0.5)
  assert.equal(item.powerReceivedW,10)
  assert.equal(parseOne(contact({ FREQ:'00014.074000', TX_PWR:'0.' })).powerSentW,0)
  for (const value of ['.', '+14.074', '-14.074', '14,074', '1e2', '0x14', '14.07.4', ' 14.074']) {
    assert.throws(() => parseOne(contact({ FREQ:value })), value)
  }
  assert.equal(parseOne(contact({FREQ:'14.0740000000',TX_PWR:'.5000000000'})).powerSentW,0.5)
  for (const fields of [{ FREQ:'.0000001' }, { TX_PWR:'.001' }, { RX_PWR:'-1' }, {FREQ:'14.0740000001'}, {TX_PWR:'0.0000000001'}]) {
    assert.throws(() => parseOne(contact(fields)), JSON.stringify(fields))
  }
})

test('independent adif-io export imports UTC, decimal precision, QSL and station ownership correctly', async () => {
  const content = await readFile(new URL('./fixtures/radio-adif-adif-io-0.6.1.adi',import.meta.url),'utf8')
  const rows = parseAdi(content).map(row => normalizeAdi(row,own))
  assert.equal(rows.length,3)
  assert.deepEqual([rows[0].item.date,rows[0].item.time,rows[0].item.frequencyMHz,rows[0].item.powerSentW],['2027-01-01','07:59:59',0.472,0.5])
  assert.equal(rows[0].item.notes,'Length-delimited <EOR> note')
  assert.equal(rows[1].item.mode,'FT4'); assert.equal(rows[1].item.rstReceived,'+05'); assert.equal(rows[1].item.qslSent,true)
  assert.equal(rows[2].item.mode,'D-STAR'); assert.equal(rows[2].item.rig,'Own rig'); assert.match(rows[2].warnings.join(' '),/RIG/)
})

test('standard modes and submodes keep portable MODE/SUBMODE fields on export', () => {
  const examples = [['OLIVIA','OLIVIA 16/1000'],['DYNAMIC','VARA FM 9600'],['FSK','SCAMP_FAST'],['MTONE','SCAMP_OO'],['OFDM','RIBBIT_SMS'],['JT9','JT9E FAST'],['PSK','8PSK125F']]
  for (const [mode,submode] of examples) {
    const item = parseOne(contact({ MODE:mode,SUBMODE:submode }))
    assert.equal(item.mode,submode)
    const out = exportAdi([{my_callsign:'BG8ABC',remote_callsign:item.remoteCallsign,date:item.date,qso_time:item.time,frequency_mhz:item.frequencyMHz,mode:item.mode}])
    const record = parseAdi(out.content)[0]
    assert.equal(record.fields.MODE,mode); assert.equal(record.fields.SUBMODE,submode)
    assert.equal(record.fields.APP_YUASHIE_MODE,undefined)
    assert.equal(parseOne(out.content).mode,submode)
    assert.throws(() => parseOne(contact({MODE:'SSB',SUBMODE:submode})),/MODE and SUBMODE disagree/)
  }
  for (const mode of ['FSK','MTONE','OFDM']) {
    const out = exportAdi([{my_callsign:'BG8ABC',remote_callsign:'JA1ABC',date:'2026-11-30',qso_time:'12:00:00',frequency_mhz:14.074,mode}])
    assert.equal(parseAdi(out.content)[0].fields.MODE,mode)
  }
  assert.throws(() => parseOne(contact({MODE:' SSB ',SUBMODE:' FT4 '})),/MODE and SUBMODE disagree/)
  assert.equal(parseOne(contact({MODE:' mfsk ',SUBMODE:' ft4 '})).mode,'FT4')
})

test('ASCII notes preserve original newlines and the 1000-character limit on export and reimport', () => {
  const row = { my_callsign:'BG8ABC',remote_callsign:'JA1ABC',date:'2026-11-30',qso_time:'12:00:00',frequency_mhz:'14.074000',mode:'FT8' }
  const notesCases = ['a'.repeat(998)+'\n'+'b', 'a'.repeat(997)+'\r\n'+'b', 'before\nliteral <EOR>\r\nafter']
  for (const notes of notesCases) {
    const out = exportAdi([{...row,notes}])
    const record = parseAdi(out.content)[0]
    const standardValue = notes.replace(/\r?\n/g,'\r\n')
    assert.equal(record.fields.NOTES,standardValue)
    assert.equal(normalizeAdi(record,own).item.notes,notes)
    if (standardValue !== notes) {
      assert.equal(JSON.parse(Buffer.from(record.fields.APP_YUASHIE_TEXT,'base64')).notes,notes)
      assert.equal(out.extensions,1)
    } else {
      assert.equal(record.fields.APP_YUASHIE_TEXT,undefined)
      assert.equal(out.extensions,0)
    }
  }
})

async function fixture(t) {
  const db = new PGlite(), app = Fastify()
  await db.exec('CREATE TABLE users(id BIGINT PRIMARY KEY); INSERT INTO users VALUES(1),(2),(3)')
  await db.exec((await readFile(new URL('../sql/005_radio.sql',import.meta.url),'utf8')).split('INSERT INTO badges')[0])
  await db.exec("INSERT INTO radio_profiles(user_id,callsign,operator_class) VALUES(1,'BG8ABC','A'),(2,'BG8DEF','B')")
  let clock = Date.UTC(2026,10,30), failAfter = 0
  const query = async (s,v) => {
    if (s.startsWith('INSERT INTO qso_logs') && failAfter && --failAfter === 0) throw Error('simulated storage failure')
    return db.query(s,v)
  }
  const pool = { query, connect:async()=>({ query, release(){} }) }
  registerRadioAdif(app,{pool,requireUser:async(req,reply)=>{
    const id=req.headers['x-test-user'];if(!['1','2','3'].includes(id)){reply.code(401).send({message:'Sign in'});return null}return{id}
  },now:()=>clock})
  const send = (path,body,user='1') => app.inject({method:body===undefined?'GET':'POST',url:'/api/radio/adif/'+path,payload:body,headers:{'x-test-user':user}})
  const preview = async (content,user='1') => {const r=await send('preview',{content},user);assert.equal(r.statusCode,200,r.body);return r.json()}
  const confirm = (content,result,user='1') => send('import',{content,previewToken:result.previewToken,confirm:true},user)
  const count = async () => Number((await db.query('SELECT COUNT(*) AS n FROM qso_logs')).rows[0].n)
  t.after(async()=>{await app.close();await db.close()})
  return { db,app,send,preview,confirm,count,tick:()=>clock+=16*60000,fail:()=>failAfter=2 }
}

test('preview is read-only, confirmation is content/account bound, duplicates are skipped and exports are isolated',async t=>{
  const {db,app,send,preview,confirm,count,tick}=await fixture(t)
  assert.equal((await app.inject('/api/radio/adif/export')).statusCode,401)
  assert.equal((await send('preview',{content:contact()},'3')).statusCode,409)
  const content = contact({MY_CITY:'Chengdu',QSL_SENT:'Y'})+contact()+contact({QSO_DATE:'20260230'})+contact({STATION_CALLSIGN:'BG8BAD'})
  const p=await preview(content)
  assert.deepEqual([p.total,p.ready,p.duplicate,p.invalid],[4,1,1,2]); assert.equal(await count(),0)
  assert.equal((await send('import',{content,previewToken:p.previewToken})).statusCode,409)
  assert.equal((await confirm(content,p,'2')).statusCode,409)
  assert.equal((await confirm(content+'\n',p)).statusCode,409)
  assert.equal((await confirm(content,{previewToken:p.previewToken.slice(0,-1)+'!'})).statusCode,409)
  assert.equal((await confirm(content,{previewToken:p.previewToken.split('.')[0]+'.'+'界'.repeat(43)})).statusCode,409)
  assert.equal(await count(),0)
  const imported = await confirm(content,p);assert.equal(imported.statusCode,200,imported.body);assert.deepEqual(imported.json(),{imported:1,duplicate:1,invalid:2})
  assert.equal(await count(),1)
  assert.equal((await db.query('SELECT count(*)::int n FROM qsl_messages')).rows[0].n,0)
  assert.deepEqual((await confirm(content,p)).json(),{imported:0,duplicate:2,invalid:2})
  const theirs=await preview(contact(),'2');assert.equal(theirs.ready,1)
  await confirm(contact(),theirs,'2');assert.equal(await count(),2)
  const exported=(await send('export')).json(); assert.equal(exported.count,1);assert.match(exported.content,/<STATION_CALLSIGN:6>BG8ABC/);assert.doesNotMatch(exported.content,/BG8DEF/)
  const other=(await send('export',undefined,'2')).json();assert.equal(other.count,1);assert.match(other.content,/BG8DEF/);assert.doesNotMatch(other.content,/Chengdu/)
  const stale=await preview(contact({CALL:'W1AW'}));tick();assert.equal((await confirm(contact({CALL:'W1AW'}),stale)).statusCode,409)
})

test('confirmation rechecks duplicates, never imports rows previously skipped, and rolls back partial writes',async t=>{
  const {db,send,preview,confirm,count,fail}=await fixture(t)
  const content=contact()
  const p1=await preview(content),p2=await preview(content)
  await confirm(content,p1)
  assert.deepEqual((await confirm(content,p2)).json(),{imported:0,duplicate:1,invalid:0})
  const duplicate=await preview(content);await db.query('DELETE FROM qso_logs')
  assert.equal((await confirm(content,duplicate)).json().imported,0);assert.equal(await count(),0)
  const batch=contact({CALL:'W1AW'})+contact({CALL:'JA2ABC'})
  const p=await preview(batch);fail();assert.equal((await confirm(batch,p)).statusCode,500);assert.equal(await count(),0)
  const changed=await preview(content);await db.query("UPDATE radio_profiles SET callsign='BG8NEW' WHERE user_id=1")
  assert.equal((await confirm(content,changed)).statusCode,409)
  assert.equal((await send('preview',{content:'a'.repeat(MAX_ADIF_BYTES+1)})).statusCode,413)
})

test('export includes more than the 500-row screen limit and rejects over-limit export without truncation',async t=>{
  const {db,send}=await fixture(t)
  await db.exec("INSERT INTO qso_logs(user_id,my_callsign,remote_callsign,qso_date,qso_time,frequency_mhz,mode) SELECT 1,'BG8ABC','JA1ABC','2026-01-01','12:00:00',14.074,'FT8' FROM generate_series(1,501)")
  let out=await send('export');assert.equal(out.statusCode,200);assert.equal(out.json().count,501);assert.equal(out.json().content.match(/<EOR>/g).length,501)
  await db.exec("INSERT INTO qso_logs(user_id,my_callsign,remote_callsign,qso_date,qso_time,frequency_mhz,mode) SELECT 1,'BG8ABC','JA1ABC','2026-01-01','12:00:00',14.074,'FT8' FROM generate_series(1,9500)")
  out=await send('export');assert.equal(out.statusCode,413);assert.equal(out.json().content,undefined)
})
