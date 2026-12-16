const { test } = require('node:test')
const { equal } = require('node:assert')

const postcss = require('postcss')

const postcssrc = require('../src/index.js')

const ctx = {
  parser: true,
  syntax: true
}

test('Interop default in validation', async () => {
  let config = await postcssrc(ctx, 'test/plugins')
  equal(config.plugins[0].default.called, true)
})

test('Initializes a plugin factory once when loading and processing CSS', async () => {
  let config = await postcssrc(ctx, 'test/plugins/factory')
  let result = await postcss(config.plugins).process('a {}', { from: undefined })
  let next = await postcss(config.plugins).process('a {}', { from: undefined })

  equal(typeof config.plugins[0], 'function')
  equal(result.root.first.nodes[0].value, '1')
  equal(next.root.first.nodes[0].value, '2')
})

test('Preserves an interop wrapper around a plugin factory', async () => {
  let config = await postcssrc({ ...ctx, wrapFactory: true }, 'test/plugins/factory')

  equal(config.plugins[0].default.postcss, true)
})
