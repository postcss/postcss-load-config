import postcssImport from 'postcss-import'
import postcssNested from 'postcss-nested'

export default async function (ctx) {
  return {
    map: ctx.map ? 'inline' : false,
    parser: ctx.parser ? 'sugarss' : false,
    plugins: [postcssNested(), postcssImport()]
  }
}
