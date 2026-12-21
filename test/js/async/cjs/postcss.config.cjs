module.exports = async function (ctx) {
  return {
    map: ctx.map ? 'inline' : false,
    parser: ctx.parser ? 'sugarss' : false,
    plugins: [require('postcss-nested')(), require('postcss-import')()]
  }
}
