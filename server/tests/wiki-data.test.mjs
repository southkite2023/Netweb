import test from 'node:test'
import assert from 'node:assert/strict'
import {wikiStatus,mergeOfficialSupplements} from '../src/wiki-data.js'
import {readFile} from 'node:fs/promises'
test('Wiki registry matches game subscriptions and Wiki events retain allowlisted evidence',async()=>{
 const base=new URL('../../public/assets/calendar/data/',import.meta.url)
 const registry=JSON.parse(await readFile(new URL('wiki-sources.json',base),'utf8'))
 const events=JSON.parse(await readFile(new URL('events.json',base),'utf8')).events
 const subscriptions=JSON.parse(await readFile(new URL('subscriptions.json',base),'utf8'))
 assert.deepEqual(registry.games.map(g=>g.game_id).sort(),[...subscriptions.games].sort());assert.equal(new Set(registry.games.map(g=>g.game_id)).size,registry.games.length)
 for(const game of registry.games){
  assert.deepEqual(Object.keys(game.types).sort(),['banner','livestream','version_update']);assert.ok(game.note)
  assert.ok(game.sources.every(u=>registry.allowed_hosts.includes(new URL(u).hostname)||(game.timeline_source?.provider==='gameg'&&u==='https://www.gameg.site/')))
 }
 for(const e of events.filter(e=>e.category==='game'&&e.sources.some(s=>s.provider==='wiki'))){assert.ok(e.sources.length);assert.ok(e.sources.every(s=>s.provider==='wiki'&&registry.allowed_hosts.includes(new URL(s.url).hostname)));if(e.time_kind==='date')assert.ok(!e.end||!e.end.includes('T'))}
})

test('fresh global checks cannot hide failed or never-successful game sources',()=>{
 const data={registry:{games:['old','never','invalid','fresh'].map(game_id=>({game_id}))},events:[],state:{updated_at:'2026-11-30T08:15:00Z',games:{
  old:{checked_at:'2026-11-30T08:15:00Z',last_success_at:'2026-11-18T01:46:13Z',error:'HTTP Error 567'},
  never:{checked_at:'2026-11-30T08:15:00Z',error:'Network is unreachable'},
  invalid:{checked_at:'2026-11-30T08:15:00Z',last_success_at:'invalid'},
  fresh:{checked_at:'2026-11-30T08:15:00Z',last_success_at:'2026-11-30T08:15:00Z'}
 }}}
 const status=wikiStatus(data,new Date('2026-11-30T08:20:00Z'))
 assert.deepEqual(status.games.map(g=>[g.game_id,g.monitor.stale]),[['old',true],['never',true],['invalid',true],['fresh',false]])
 assert.equal(status.games[0].monitor.last_success_at,'2026-11-18T01:46:13Z')
 assert.equal(status.games[0].monitor.error,'HTTP Error 567')
})

test('transient source failure keeps recent data fresh while preserving the error',()=>{
 const data={registry:{games:[{game_id:'a'}]},events:[],state:{updated_at:'2026-11-30T08:15:00Z',games:{a:{last_success_at:'2026-11-30T08:10:00Z',error:'403'}}}}
 const monitor=wikiStatus(data,new Date('2026-11-30T08:20:00Z')).games[0].monitor
 assert.equal(monitor.stale,false)
 assert.equal(monitor.error,'403')
 assert.equal(wikiStatus(data,new Date('2026-11-30T08:30:01Z')).games[0].monitor.stale,true)
})

test('stopped or invalid global monitor stays stale even with a recent source success',()=>{
 for(const updated_at of ['2026-11-30T07:00:00Z','invalid',undefined]){
  const data={registry:{games:[{game_id:'a'}]},events:[],state:{updated_at,games:{a:{last_success_at:'2026-11-30T08:15:00Z'}}}}
  assert.equal(wikiStatus(data,new Date('2026-11-30T08:20:00Z')).games[0].monitor.stale,true)
 }
})
test('status exposes delayed monitor and missing types without claiming no events',()=>{
 const data={registry:{checked_on:'2026-11-02',games:[{game_id:'a',types:{livestream:'pending'},sources:[]}]},events:[],state:{updated_at:'2026-11-02T00:00:00Z',games:{a:{mode:'watch',error:'403'}}}}
 const status=wikiStatus(data,new Date('2026-11-02T01:00:00Z'));assert.equal(status.games[0].monitor.stale,true);assert.equal(status.games[0].types.livestream,'pending');assert.equal(status.games[0].event_count,0);assert.equal(status.games[0].monitor.error,'403')
})

test('different pools on the same day keep their existing UIDs and refreshed official records',()=>{
 const common={game:{game_id:'a',server:'cn'},event_type:'banner',boundary:'start',start:'2026-11-24T05:00:00+08:00'}
 const upstream={...common,id:'upstream-pool',source_key:'gameg:a/cn/event/pool-one:start'}
 const official={...common,id:'official-pool',official_supplement:true,title:'Different pool'}
 const merged=mergeOfficialSupplements([official],[upstream,{...official,title:'Old cached title'}])
 assert.deepEqual(merged.map(e=>e.id),['upstream-pool','official-pool'])
 assert.equal(merged[1].title,'Different pool')
 assert.deepEqual(mergeOfficialSupplements([official]),[official])
})

test('only an explicitly mapped source in the same server covers an official supplement',()=>{
 const upstream={id:'existing-uid',game:{game_id:'a',server:'cn'},source_key:'gameg:a/cn/event/known-pool:end'}
 const official={id:'official-uid',game:{game_id:'a',server:'cn'},official_supplement:true,covered_by_source_key:upstream.source_key}
 assert.deepEqual(mergeOfficialSupplements([official],[upstream]),[upstream])
 assert.equal(mergeOfficialSupplements([official],[{...upstream,game:{game_id:'a',server:'global'}}]).length,2)
 assert.equal(mergeOfficialSupplements([official],[{...upstream,source_key:'gameg:a/cn/event/other-pool:end'}]).length,2)
})
