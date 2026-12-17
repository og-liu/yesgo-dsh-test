import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

test('测试插件菜单指向只显示测试界面的主面板', () => {
  const manifest = JSON.parse(readFileSync('package.json', 'utf8'))
  let module
  const window = { __ModuleLoader__: { load(value) { module = value } } }
  runInNewContext(readFileSync('client.js', 'utf8'), { window })
  assert.equal(module.id, manifest.name)
  const plugin = module.factory(name => {
    assert.equal(name, 'react')
    return { createElement: (type, props, ...children) => ({ type, props, children }) }
  })
  const entries = new Map()
  plugin.apply({ slots: {
    inject: (_, register) => register(),
    register: (options, component) => entries.set(options.name, { options, component }),
  } })
  const menu = entries.get('sidebar.panellist')
  const main = entries.get('main')
  assert.equal(menu.options.label(), '测试插件')
  assert.equal(menu.options.id, manifest.name)
  assert.equal(menu.options.id, main.options.key)
  assert.deepEqual(main.component().children, ['测试界面'])
})
