import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { compileScript, parse } from '@vue/compiler-sfc'
import { computed, effectScope, ref, watch } from 'vue'

// Exercise the actual component setup with controlled network responses.
const { descriptor } = parse(readFileSync(new URL('../src/components/MinecraftWhitelistPanel.vue', import.meta.url), 'utf8'))
const script = compileScript(descriptor, { id: 'minecraft-panel-test' }).content
const createComponent = new Function('computed', 'ref', 'watch', 'useI18n', 'api', 'auth',
  script.replace(/^import .*$/gm, '').replace('export default', 'return'))

async function panel(t, api) {
  const scope = effectScope()
  t.after(() => scope.stop())
  const component = createComponent(computed, ref, watch, () => ({ locale: ref('zh') }), api, { ready: true, user: { id: 1 } })
  const state = scope.run(() => component.setup({}, { expose() {} }))
  await new Promise(resolve => setImmediate(resolve))
  return state
}

test('failed Minecraft binding keeps its actionable error after refreshing account state', async t => {
  let reads = 0
  const message = '未找到此 Minecraft Java 玩家，请核对游戏内名称。'
  const state = await panel(t, {
    minecraftAccount: async () => { reads++; return { account: null } },
    bindMinecraft: async () => { throw new Error(message) },
  })
  state.minecraftName.value = 'UnknownPlayer'
  await state.bind()
  assert.equal(reads, 2)
  assert.equal(state.error.value, message)
  assert.equal(state.minecraftName.value, 'UnknownPlayer')
  assert.equal(state.busy.value, false)
})

test('a failed status refresh does not replace the original binding error', async t => {
  let reads = 0
  const message = '此玩家名或 UUID 已被另一网站账户登记，请联系管理员。'
  const state = await panel(t, {
    minecraftAccount: async () => {
      if (++reads > 1) throw new Error('暂时无法读取状态')
      return { account: null }
    },
    bindMinecraft: async () => { throw new Error(message) },
  })
  state.minecraftName.value = 'ExistingPlayer'
  await state.bind()
  assert.equal(state.error.value, message)
  assert.equal(state.loading.value, false)
  assert.equal(state.busy.value, false)
})
