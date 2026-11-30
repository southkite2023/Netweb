import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {makeCalendar} from '../public/assets/calendar/calendar.js';
import {metadata} from '../public/assets/calendar/catalog.js';
import {mergeOfficialSupplements} from '../server/src/wiki-data.js';

const registry=JSON.parse(readFileSync('public/assets/calendar/data/wiki-sources.json'));
const {events}=JSON.parse(readFileSync('public/assets/calendar/data/events.json'));
const imported=events.filter(e=>e.official_supplement&&['reverse1999','azurlane','deepspace'].includes(e.game.game_id));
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
