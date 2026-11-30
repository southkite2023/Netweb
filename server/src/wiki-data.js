import { readFile } from 'node:fs/promises'
const DATA = new URL('../../dist/assets/calendar/data/', import.meta.url)
const STATE = new URL('../../calendar-state/wiki-state.json', import.meta.url)
// Explicit identities for the already-published 7.2 first-phase supplements.
const existingSupplementSources={
  'ff38f7cc-ba4a-5531-970a-7938bf58a1b0':'gameg:genshin-impact/cn/event/banner-7-2-phase1:start',
  'dc86e629-7ef2-5e1a-8d09-dbe4d02f8264':'gameg:genshin-impact/cn/event/banner-7-2-phase1:end',
}
export function mergeOfficialSupplements(snapshotEvents, monitoredEvents=snapshotEvents) {
  const events=monitoredEvents.filter(e=>!e.official_supplement)
  for(const e of snapshotEvents.filter(e=>e.official_supplement)){
    // Only an explicit source identity can cover a supplement. Separate pools may share a day.
    const sourceKey=e.covered_by_source_key||existingSupplementSources[e.id]
    const covered=events.some(x=>x.id===e.id||(sourceKey&&x.source_key===sourceKey&&x.game?.game_id===e.game?.game_id&&x.game?.server===e.game?.server))
    if(!covered)events.push(e)
  }
  return events
}
export async function loadWikiData() {
  const [catalog, snapshot, registry] = await Promise.all(['subscriptions.json','events.json','wiki-sources.json'].map(async name=>JSON.parse(await readFile(new URL(name,DATA),'utf8'))))
  let state
  try { state=JSON.parse(await readFile(STATE,'utf8')); if(!Array.isArray(state.events))state=null } catch { state=null }
  // A timer never modifies the deployed snapshot; a broken state falls back to that verified Wiki snapshot.
  const events=mergeOfficialSupplements(snapshot.events,state?.events)
  return { catalog, events, registry, state }
}
export function wikiStatus(data, now=new Date()) {
  const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(now)
  const expired=value=>!value||!Number.isFinite(Date.parse(value))||now-Date.parse(value)>20*60*1000
  const taskStale=expired(data.state?.updated_at)
  return {checked_on:data.registry.checked_on, updated_at:data.state?.updated_at||null,interval_minutes:5,games:data.registry.games.map(g=>{
    const events=data.events.filter(e=>e.game?.game_id===g.game_id&&e.schedule_state==='scheduled'&&(e.end||e.start)?.slice(0,10)>=today)
    const monitor=data.state?.games?.[g.game_id]
    // A running task can keep failing one source while updating the others.
    const stale=taskStale||expired(monitor?.last_success_at)
    return {...g,event_count:events.length,event_types:[...new Set(events.map(e=>e.event_type))],monitor:monitor?{...monitor,stale}:{mode:g.adapter?'auto':'watch',stale:true,message:'监测尚未运行；当前为已核验Wiki快照'}}
  })}
}
