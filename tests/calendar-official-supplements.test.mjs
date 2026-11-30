import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {makeCalendar} from '../public/assets/calendar/calendar.js';
import {makeCalendar as makeServerCalendar} from '../server/src/selection-calendar.js';
import {metadata} from '../public/assets/calendar/catalog.js';
import {mergeOfficialSupplements} from '../server/src/wiki-data.js';
import {availableTypes, sourceRecords} from '../public/assets/calendar/presentation.js';
import {dateReview} from '../public/assets/calendar/date-status.js';

const registry=JSON.parse(readFileSync('public/assets/calendar/data/wiki-sources.json'));
const {events}=JSON.parse(readFileSync('public/assets/calendar/data/events.json'));
const imported=events.filter(e=>e.official_supplement&&!e.supplement_batch&&['reverse1999','azurlane','deepspace'].includes(e.game.game_id));
const expanded=events.filter(e=>e.supplement_batch==='official-cn-20261130-expanded');
const followup=events.filter(e=>e.supplement_batch==='official-cn-20261130-followup');
const choose=id=>new Map([[id,{kind:'games',types:['banner'],format:'exact',duration:false,boundaries:'both'}]]);

test('official banner supplements survive a successful monitor refresh and keep distinct stable IDs',()=>{
 assert.equal(imported.length,8);
 assert.equal(new Set(imported.map(e=>e.id)).size,8);
 for(const e of imported){
  assert.equal(e.game.server,'cn');assert.equal(e.timezone,'Asia/Shanghai');
  assert.ok(e.sources.some(s=>s.authority==='official'&&s.url===e.url));
 }
 const unrelated={...imported[0],id:'different-pool-same-day',official_supplement:false,source_key:'gameg:reverse-1999/cn/event/different:start'};
 const merged=mergeOfficialSupplements(events,[unrelated]);
 assert.ok(merged.includes(unrelated));
 for(const e of imported)assert.ok(merged.some(x=>x.id===e.id));
 for(const id of ['reverse1999','azurlane','deepspace']){
  assert.deepEqual(metadata[id].supplemental_banners,registry.games.find(g=>g.game_id===id).supplemental_banners);
 }
});

test('new official records remain usable after a monitor refresh with no dates for that type',()=>{
 assert.equal(expanded.length,71);
 const merged=mergeOfficialSupplements(events,[]);
 for(const e of expanded){
  assert.ok(merged.some(x=>x.id===e.id));
  assert.equal(e.game.server,'cn');assert.equal(e.timezone,'Asia/Shanghai');
  assert.ok(e.sources.some(s=>s.authority==='official'&&s.url===e.url));
 }
 for(const id of new Set(expanded.map(e=>e.game.game_id))){
  const registered=registry.games.find(g=>g.game_id===id);
  for(const field of ['supplemental_banners','supplemental_dates'])assert.deepEqual(metadata[id][field],registered[field]);
 }
 const refreshed={...metadata.deepspace,date_summary:{},source_records:{},source_reviews:{version_update:{status:'source_not_listed'}},coverage_types:{version_update:'pending'}};
 assert.ok(availableTypes(refreshed).includes('version_update'));
 assert.equal(dateReview('deepspace','version_update',refreshed).status,'recorded');
 assert.ok(sourceRecords(refreshed,'version_update').some(r=>r.start==='2026-11-06'));
});

test('same-day pools keep separate reminders and weapon exclusions work for official supplements',()=>{
 const zzz=expanded.filter(e=>e.game.game_id==='zzz'&&e.event_type==='banner');
 assert.equal(zzz.length,8);
 assert.equal(new Set(zzz.filter(e=>e.boundary==='start').map(e=>e.id)).size,4);
 assert.equal(mergeOfficialSupplements(zzz,[]).length,8);
 const chosen=choose('zzz');chosen.get('zzz').weapons=false;
 const characters=makeCalendar(expanded,chosen);
 assert.equal(characters.count,4);
 assert.doesNotMatch(characters.text,/蜃炎梦火|星韵流彩/);
 assert.match(characters.text,/燃夜为昼/);assert.match(characters.text,/璨光清音/);
 assert.match(characters.text,/DTSTART;VALUE=DATE:20261202/);
 assert.match(characters.text,/DTSTART:20270112T065900Z/);
 const unknownEnd=expanded.filter(e=>e.official_record_id==='endfield-sweet-trade-20261125');
 assert.equal(unknownEnd.length,1);assert.equal(unknownEnd[0].boundary,'start');
 assert.equal(unknownEnd[0].time_kind,'date');assert.equal(unknownEnd[0].end,null);
});

test('confirmed Genshin phase two replaces the estimate and explicit weapon events are not duplicated',()=>{
 const records=metadata.genshin.supplemental_banners;
 const phase=records.find(r=>r.id==='genshin-7.2-2');
 assert.equal(phase.end,'2026-12-15T14:59:00+08:00');
 assert.deepEqual(phase.certainty,{start:'confirmed',end:'confirmed'});
 assert.equal(makeCalendar(expanded,choose('genshin')).count,4);
 const characters=choose('genshin');characters.get('genshin').weapons=false;
 assert.equal(makeCalendar(expanded,characters).count,2);
});

test('current and upcoming CN dates retain official precision, maintenance starts and historical previews',()=>{
 const selection=new Map([...new Set(expanded.map(e=>e.game.game_id))].map(id=>[id,{kind:'games',types:['banner','version_update','livestream'],format:'exact',duration:false,boundaries:'both'}]));
 const text=makeCalendar(expanded,selection).text;
 for(const value of ['20261124T210000Z','20261202T205900Z','20261203T015900Z','20261203T020000Z','20261221T035900Z','20261205T210000Z','20261213T205900Z','20261201T000000Z','20261201T220000Z','20261202T161000Z','20261106T110000Z','20261120T103000Z','20261121T113000Z'])assert.ok(text.includes('DTSTART:'+value),value);
 assert.match(text,/DTSTART;VALUE=DATE:20261112/);
 assert.match(text,/DTSTART;VALUE=DATE:20261126/);
 for(const e of expanded.filter(e=>e.event_type==='version_update'))assert.equal(e.end,null);
 for(const e of expanded.filter(e=>e.event_type==='livestream'))assert.match(e.calendar_note,/历史前瞻场次/);
 const records=sourceRecords({supplemental_dates:[{id:'pool-a',event_type:'banner',start:'2026-12-02'},{id:'pool-b',event_type:'banner',start:'2026-12-02'}],source_records:{banner:[{id:'pool-a',start:'2026-12-02'}]}},'banner');
 assert.deepEqual(records.map(r=>r.id),['pool-a','pool-b']);
});

test('server subscriptions export exactly the same official records and weapon filtering as the browser',()=>{
 for(const weapons of [true,false]){
  const selection=new Map([...new Set(expanded.map(e=>e.game.game_id))].map(id=>[id,{kind:'games',types:['banner','version_update','livestream'],format:'exact',duration:false,boundaries:'both',weapons}]));
  assert.deepEqual(makeServerCalendar(expanded,selection),makeCalendar(expanded,selection));
 }
});

test('official precision is retained: maintenance-relative dates are all-day reminders, exact ends are converted from China time',()=>{
 const azur=makeCalendar(imported,choose('azurlane')).text;
 assert.match(azur,/DTSTART;VALUE=DATE:20261124/);
 assert.match(azur,/DTSTART;VALUE=DATE:20261210/);
 assert.doesNotMatch(azur,/DTSTART:\d{8}T/);
 const reverse=makeCalendar(imported,choose('reverse1999')).text;
 assert.match(reverse,/DTSTART:20261125T210000Z/);
 assert.match(reverse,/DTSTART:20261209T205900Z/);
 assert.match(reverse,/DTSTART:20261207T205900Z/);
 const deepspace=makeCalendar(imported,choose('deepspace')).text;
 assert.match(deepspace,/DTSTART;VALUE=DATE:20261106/);
 assert.match(deepspace,/DTSTART:20261123T205900Z/);
 assert.match(deepspace,/历史排期/);
});

test('independent chronicled and memory pools retain their own identities and weapon filters',()=>{
 assert.equal(followup.length,9);
 assert.equal(new Set(events.map(e=>e.id)).size,events.length);
 for(const e of followup){
  assert.equal(e.game.server,'cn');assert.equal(e.timezone,'Asia/Shanghai');
  assert.ok(e.sources.some(s=>s.authority==='official'&&s.url===e.url));
  assert.ok(mergeOfficialSupplements(events,[]).some(x=>x.id===e.id));
 }
 for(const game of ['genshin','wuwa']){
  const registered=registry.games.find(g=>g.game_id===game);
  for(const field of ['supplemental_banners','supplemental_dates'])assert.deepEqual(metadata[game][field],registered[field]);
  const selection=choose(game);
  assert.equal(makeCalendar(followup,selection).count,4);
  selection.get(game).weapons=false;
  const characters=makeCalendar(followup,selection);
  assert.equal(characters.count,2);
  assert.doesNotMatch(characters.text,/溢彩心念|回响铸忆/);
  assert.deepEqual(makeServerCalendar(followup,selection),characters);
 }
 // Same-time ordinary and chronicled wishes are separate pools, never date-deduplicated.
 assert.equal(makeCalendar([...expanded,...followup],choose('genshin')).count,8);
 const collectionText=makeCalendar(followup,choose('genshin')).text.replace(/\r\n /g,'');
 assert.match(collectionText,/SUMMARY:原神 · 「炎天铸名」入池/);
 assert.match(collectionText,/SUMMARY:原神 · 「溢彩心念」「星鹫赤羽」「岩峰巡歌」「冲浪时光」「山王长牙」入池/);
 const chronicled=metadata.genshin.supplemental_banners.find(r=>r.id==='genshin-7.2-natlan');
 assert.equal(chronicled.start,'2026-11-24T18:00:00+08:00');
 assert.equal(chronicled.end,'2026-12-15T14:59:00+08:00');
 assert.deepEqual(chronicled.certainty,{start:'confirmed',end:'confirmed'});
});

test('memory-convene dates and announced annual chapter keep official time precision',()=>{
 const selection=new Map([['wuwa',{kind:'games',types:['banner','version_update'],format:'exact',duration:false,boundaries:'both'}]]);
 const result=makeCalendar(followup,selection);
 assert.equal(result.count,5);
 assert.match(result.text,/DTSTART;VALUE=DATE:20261112/);
 assert.match(result.text,/DTSTART:20261221T035900Z/);
 assert.match(result.text,/DTSTART;VALUE=DATE:20261222/);
 assert.doesNotMatch(result.text,/DTSTART:20261222T/);
 const annual=followup.find(e=>e.event_type==='version_update');
 assert.equal(annual.end,null);assert.equal(annual.game.version,undefined);
 assert.deepEqual(makeServerCalendar(followup,selection),result);
});
