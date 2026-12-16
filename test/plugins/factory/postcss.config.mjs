export default function config({ wrapFactory }) {
  let calls = 0

  function factory() {
    calls += 1
    return {
      Once(root) {
        root.first.append({ prop: '--initializations', value: String(calls) })
      },
      postcssPlugin: 'count-initializations'
    }
  }
  factory.postcss = true

  return { plugins: [wrapFactory ? { default: factory } : factory] }
}
