<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { request } from '../lib/api'
import { auth } from '../lib/auth'

const emit = defineEmits(['imported'])
const { locale } = useI18n()
const input = ref(null), content = ref(''), filename = ref(''), preview = ref(null), accepted = ref(false), busy = ref(''), error = ref(''), notice = ref('')
let revision = 0
const copy = computed(() => ({
  zh: { title:'ADIF 导入与导出', intro:'导入 .adi / .adif 文件，先预览再确认。每次最多 512 KiB、500 条；需要精确频率 FREQ。文件按 UTC 读写，预览和日志显示北京时间（UTC+8）。', choose:'选择文件并预览', export:'导出全部日志', working:'处理中…', file:'文件', ready:'可导入', duplicate:'重复 · 跳过', invalid:'无效 · 跳过', number:'序号', call:'对方呼号', time:'北京时间', freq:'MHz / 模式', status:'结果', details:'查看导入内容和提示', empty:'—', agree:'我已检查预览，同意仅添加可导入记录。重复和无效记录将跳过，现有记录不会被覆盖。', confirm:'确认导入', cancel:'取消预览', imported:'已导入', exported:'已导出', records:'条', limits:'导出当前账户全部日志（最多 10,000 条，不受搜索筛选影响）。中文台站信息、备注及自定义模式通过 Yuashie 扩展保留，其他软件可能不显示这些扩展。仅支持 ADI，不支持 ADX。', privacy:'只导入到当前账户。QSL 标记仅作为日志记录，不会发送卡片。未支持的字段会在预览中提示并省略。', large:'文件不能超过 512 KiB。', type:'请选择 .adi 或 .adif 文件。', more:'RST 己/对 · 功率 己/对 · QTH / 设备 / 天线 / 备注', flags:'QSL 需要 / 已发 / 已收', yes:'是', no:'否' },
  en: { title:'ADIF import & export', intro:'Preview an .adi / .adif file before importing. Maximum 512 KiB and 500 contacts; FREQ is required. Files use UTC; previews and logs use Beijing time (UTC+8).', choose:'Choose file & preview', export:'Export all contacts', working:'Working…', file:'File', ready:'Ready', duplicate:'Duplicate · skip', invalid:'Invalid · skip', number:'#', call:'Contact', time:'Beijing time', freq:'MHz / mode', status:'Result', details:'View contact details and warnings', empty:'—', agree:'I reviewed the preview and agree to add only ready contacts. Duplicates and invalid contacts will be skipped; existing logs stay intact.', confirm:'Confirm import', cancel:'Cancel preview', imported:'Imported', exported:'Exported', records:'contacts', limits:'Exports all contacts in this account (up to 10,000), regardless of search. Non-ASCII station text, notes and custom modes are preserved in Yuashie extensions; other loggers may not display them. ADI only; ADX is not supported.', privacy:'Imports belong to the current account. QSL flags are log metadata and do not send cards. Unsupported fields are listed in the preview and omitted.', large:'The file must not exceed 512 KiB.', type:'Choose an .adi or .adif file.', more:'RST sent/received · power sent/received · QTH / rig / antenna / notes', flags:'QSL requested / sent / received', yes:'Yes', no:'No' },
  ja: { title:'ADIF インポート・エクスポート', intro:'.adi / .adif を確認してから取り込みます。最大 512 KiB・500 件。正確な周波数 FREQ が必要です。ファイルは UTC、プレビューとログは北京時間（UTC+8）です。', choose:'ファイルを選択・確認', export:'全ログを書き出す', working:'処理中…', file:'ファイル', ready:'取り込み可能', duplicate:'重複・スキップ', invalid:'無効・スキップ', number:'番号', call:'相手局', time:'北京時間', freq:'MHz / モード', status:'結果', details:'内容・注意点を表示', empty:'—', agree:'内容を確認し、取り込み可能な記録のみ追加します。重複・無効な記録はスキップされ、既存のログは変更されません。', confirm:'取り込みを確定', cancel:'キャンセル', imported:'取り込み済み', exported:'書き出し済み', records:'件', limits:'検索条件にかかわらず、このアカウントの全ログ（最大 10,000 件）を書き出します。非 ASCII の局情報・摘要とカスタムモードは Yuashie 拡張で保持します。他ソフトでは表示されない場合があります。ADI のみ対応、ADX は未対応です。', privacy:'現在のアカウントにのみ取り込みます。QSL 状態は記録のみでカードは送信しません。未対応の項目はプレビューに表示し、省略します。', large:'ファイルは 512 KiB 以下にしてください。', type:'.adi または .adif を選択してください。', more:'RST 送受信・出力 送受信・QTH / 無線機 / アンテナ / 摘要', flags:'QSL 必要 / 送信 / 受信', yes:'はい', no:'いいえ' },
}[locale.value] || {}))

function reset() { revision++; content.value=''; filename.value=''; preview.value=null; accepted.value=false; error.value=''; notice.value=''; busy.value=''; if(input.value) input.value.value='' }
watch(() => auth.user?.id, reset)
onBeforeUnmount(() => revision++)
async function choose(event) {
  const file = event.target.files?.[0]
  reset()
  if (!file) return
  if (!/\.(adi|adif)$/i.test(file.name)) { error.value=copy.value.type; return }
  if (file.size > 512*1024) { error.value=copy.value.large; return }
  const current = revision
  busy.value='preview'
  try {
    const text = await file.text()
    if (current !== revision) return
    const result = await request('/radio/adif/preview', { method:'POST', body:JSON.stringify({content:text}) })
    if (current !== revision) return
    content.value=text; filename.value=file.name; preview.value=result
  } catch(e) { if (current === revision) error.value=e.message }
  finally { if (current === revision) busy.value='' }
}
async function confirmImport() {
  if (!accepted.value || !preview.value?.ready || busy.value) return
  const current = revision
  busy.value='import'; error.value=''
  try {
    const result = await request('/radio/adif/import', { method:'POST', body:JSON.stringify({content:content.value, previewToken:preview.value.previewToken, confirm:true}) })
    if (current !== revision) return
    reset()
    notice.value=`${copy.value.imported} ${result.imported} ${copy.value.records} · ${copy.value.duplicate} ${result.duplicate} · ${copy.value.invalid} ${result.invalid}`
    emit('imported')
  } catch(e) { if (current === revision) error.value=e.message }
  finally { if (current === revision) busy.value='' }
}
async function download() {
  const current = revision
  busy.value='export'; error.value=''; notice.value=''
  try {
    const result = await request('/radio/adif/export')
    if (current !== revision) return
    const url = URL.createObjectURL(new Blob([result.content], {type:'text/plain;charset=us-ascii'}))
    const link = document.createElement('a')
    link.href=url; link.download=result.filename; document.body.appendChild(link); link.click(); link.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    notice.value=`${copy.value.exported} ${result.count} ${copy.value.records}.`
  } catch(e) { if (current === revision) error.value=e.message }
  finally { if (current === revision) busy.value='' }
}
</script>

<template>
  <section class="radio-adif" :aria-busy="Boolean(busy)">
    <div class="adif-heading"><div><h2>{{copy.title}}</h2><p>{{copy.intro}}</p></div><div class="adif-actions">
      <input ref="input" class="adif-file" type="file" accept=".adi,.adif" :aria-label="copy.choose" :disabled="Boolean(busy)" @change="choose">
      <button type="button" class="secondary-action" :disabled="Boolean(busy)" @click="input?.click()">{{busy==='preview'?copy.working:copy.choose}}</button>
      <button type="button" class="secondary-action" :disabled="Boolean(busy)" @click="download">{{busy==='export'?copy.working:copy.export}}</button>
    </div></div>
    <p class="adif-help">{{copy.limits}}</p><p class="adif-help">{{copy.privacy}}</p>
    <p v-if="error" class="form-error" role="alert">{{error}}</p><p v-if="notice" class="form-success" role="status">{{notice}}</p>
    <div v-if="preview" class="adif-preview">
      <p class="adif-filename">{{copy.file}}: {{filename}}</p>
      <p class="adif-counts" role="status"><span>{{copy.ready}} {{preview.ready}}</span><span>{{copy.duplicate}} {{preview.duplicate}}</span><span>{{copy.invalid}} {{preview.invalid}}</span></p>
      <div class="adif-table-wrap" tabindex="0" :aria-label="copy.details"><table class="radio-table"><thead><tr><th>{{copy.number}}</th><th>{{copy.call}}</th><th>{{copy.time}}</th><th>{{copy.freq}}</th><th>{{copy.status}}</th></tr></thead><tbody>
        <template v-for="entry in preview.entries" :key="entry.number"><tr><td>{{entry.number}}</td><td>{{entry.item?.remoteCallsign||copy.empty}}</td><td>{{entry.item?`${entry.item.date} ${entry.item.time}`:copy.empty}}</td><td>{{entry.item?`${entry.item.frequencyMHz} / ${entry.item.mode}`:copy.empty}}</td><td>{{copy[entry.status]}}</td></tr>
          <tr v-if="entry.error || entry.item"><td colspan="5" class="adif-detail"><p v-if="entry.error" class="form-error">{{entry.error}}</p><details v-if="entry.item"><summary>{{copy.details}}</summary><p>{{entry.item.myCallsign}} → {{entry.item.remoteCallsign}}</p><p>{{copy.more}}</p><p>{{entry.item.rstSent||'—'}} / {{entry.item.rstReceived||'—'}} · {{entry.item.powerSentW??'—'}} W / {{entry.item.powerReceivedW??'—'}} W · {{entry.item.qth||'—'}} / {{entry.item.rig||'—'}} / {{entry.item.antenna||'—'}} / {{entry.item.notes||'—'}}</p><p>{{copy.flags}}: {{[entry.item.qslRequested,entry.item.qslSent,entry.item.qslReceived].map(x=>x?copy.yes:copy.no).join(' / ')}}</p><p v-for="warning in entry.warnings" :key="warning">{{warning}}</p></details></td></tr>
        </template>
      </tbody></table></div>
      <label class="adif-consent"><input v-model="accepted" type="checkbox" :disabled="Boolean(busy)||!preview.ready">{{copy.agree}}</label>
      <div class="adif-actions"><button class="primary-action" type="button" :disabled="Boolean(busy)||!accepted||!preview.ready" @click="confirmImport">{{busy==='import'?copy.working:copy.confirm}} ({{preview.ready}})</button><button class="secondary-action" type="button" :disabled="Boolean(busy)" @click="reset">{{copy.cancel}}</button></div>
    </div>
  </section>
</template>

<style scoped>
.radio-adif { padding:20px; margin:18px 0; border:1px solid var(--line); border-radius:20px; background:var(--bg-card,rgba(128,145,133,.07)); backdrop-filter:blur(20px) saturate(135%); }
.adif-heading { display:flex; align-items:flex-start; justify-content:space-between; gap:18px; }
h2 { font-size:16px; margin:0 0 8px; }
p { line-height:1.65; margin:6px 0; }
.adif-heading p,.adif-help { font-size:12px; color:var(--muted); }
.adif-help { margin-top:8px; }
.adif-actions { display:flex; align-items:center; flex-wrap:wrap; gap:8px; flex-shrink:0; }
.adif-actions button { font-size:12px; border-radius:999px; }
.adif-file { display:none; }
.adif-preview { margin-top:18px; padding-top:14px; border-top:1px solid var(--line); }
.adif-filename { overflow-wrap:anywhere; font-size:13px; }
.adif-counts { display:flex; flex-wrap:wrap; gap:10px; font-size:13px; }
.adif-counts span { padding:4px 10px; background:var(--bg-soft,rgba(128,145,133,.08)); border-radius:20px; }
.adif-table-wrap { overflow:auto; max-height:440px; margin:12px 0; border:1px solid var(--line); border-radius:14px; }
.adif-table-wrap table { width:100%; min-width:580px; }
.adif-table-wrap th { position:sticky; top:0; background:var(--bg); z-index:1; }
.adif-detail { white-space:normal; overflow-wrap:anywhere; font-size:12px; }
.adif-detail summary { cursor:pointer; color:var(--muted); }
.form-error,.form-success { border-radius:12px; }
.adif-consent { display:flex; gap:10px; align-items:flex-start; margin:14px 0; font-size:13px; line-height:1.7; }
.adif-consent input { margin-top:5px; flex-shrink:0; }
button:disabled { opacity:.5; cursor:not-allowed; }
@media(max-width:800px) { .adif-heading { flex-direction:column; } .radio-adif { padding:16px; } .adif-actions { width:100%; } .adif-actions button { flex:1; } }
</style>
