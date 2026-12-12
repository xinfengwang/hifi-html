#!/usr/bin/env node
// Zero-dependency packer for trusted, single-page HTML + CSS + classic JS.
import { readFile, writeFile, mkdir, realpath } from 'node:fs/promises'
import { resolve, dirname, join } from 'node:path'
import { Script } from 'node:vm'
import { paint } from './theme.mjs'

const read = file => readFile(file, 'utf8')
function check(html) {
  const problems = new Set()
  const script = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi
  for (const [, attrs, code] of html.matchAll(script)) {
    if (/\bsrc\s*=/i.test(attrs)) problems.add('External script source')
    const type = attrs.match(/\btype\s*=\s*["']?([^\s"'>]+)/i)?.[1]?.toLowerCase()
    if (type === 'module') problems.add('Use classic scripts for this offline profile')
    if (!type || /^(?:text|application)\/(?:java|ecma)script$/.test(type)) new Script(code)
  }
  const doc = html.replace(script, '').replace(/<!--[\s\S]*?-->/g, '')
  if (!/<html\b/i.test(doc) || !/<\/html\s*>/i.test(doc)) problems.add('Missing html element')
  if (!/<meta\b[^>]*\bname\s*=\s*["']?viewport\b/i.test(doc)) problems.add('Missing viewport')
  if (/<!--\s*hifi:(?:styles|script|libs|theme)\b/.test(html)) problems.add('Unfilled pack slot')
  for (const [tag] of doc.matchAll(/<(?:img|source|link|video|audio|iframe|object|image|use|embed)\b[^>]*>/gi)) {
    for (const [, value] of tag.matchAll(/\s(?:src|srcset|href|xlink:href|poster|data)\s*=\s*["']?([^\s"'>]+)/gi)) {
      if (!/^(?:data:|#)/i.test(value)) problems.add('External asset ' + value.slice(0, 80))
    }
  }
  for (const [, css] of doc.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi)) {
    const rules = css.replace(/\/\*[\s\S]*?\*\//g, '')
    if (/@import\b/i.test(rules)) problems.add('CSS import')
    for (const [, value] of rules.matchAll(/url\(\s*["']?([^"')\s]+)/gi)) {
      if (!/^(?:data:|#)/i.test(value)) problems.add('External CSS URL ' + value.slice(0, 80))
    }
  }
  if (problems.size) throw Error([...problems].join('\n'))
}


// A declaration in the source opts in. Raw library files are never loaded by the browser.
async function includeLibraries(html) {
  const slots = [...html.matchAll(/<!--\s*hifi:libs\b([\s\S]*?)-->/g)]
  if (!slots.length) return html
  const [tag, spec] = slots[0]
  if (slots.length !== 1 || html.indexOf(tag) > html.indexOf('<!-- hifi:styles -->'))
    throw Error('Place one hifi:libs declaration before hifi:styles')
  const names = new Set(spec.trim().split(/\s+/))
  const asset = async name => {
    try { return await read(new URL('../assets/vendor/' + name, import.meta.url)) }
    catch (e) {
      if (e.code === 'ENOENT') throw Error('Missing ' + name + '. Install the full hifi-html bundle or remove the library declaration and use native controls.')
      throw e
    }
  }
  const parts = []
  for (const name of names) {
    if (!['tiny','charts','map','icons'].includes(name))
      throw Error('Unknown hifi:libs entry: ' + name)
    if (name === 'tiny' || name === 'map') {
      const css = await asset(name + '.css')
      if (/<\/style\b/i.test(css)) throw Error('Unescaped CSS in ' + name)
      parts.push('<style data-hifi="' + name + '">' + css + '</style>')
    }
    const js = await asset(name + '.js')
    if (/<\/script\b/i.test(js)) throw Error('Unescaped JS in ' + name)
    parts.push('<script data-hifi="' + name + '">\n' + js + '\n</script>')
  }
  const notices = await asset('NOTICES.txt')
  parts.push('<script type="text/plain" id="hifi-notices">' + notices.replace(/<\/script/gi, '<\\/script') + '</script>')
  return html.replace(tag, () => parts.join('\n'))
}

async function main(args) {
  if (args.length === 2 && args[0] === '--check') {
    check(await read(args[1]))
    console.log('Static checks passed. Test behavior and offline rendering in a browser.')
    return
  }
  const force = args.length === 3 && args[2] === '--force'
  if ((!force && args.length !== 2) || args.some(a => !a))
    throw Error('Usage: node pack.mjs SOURCE_DIR OUTPUT.html [--force] | --check FILE.html')
  const [src, dest] = args.map(a => resolve(a))
  const paths = ['index.html', 'style.css', 'app.js'].map(file => join(src, file))
  if (!/\.html?$/i.test(dest)) throw Error('Choose an HTML output path')
  const [html, css, js] = await Promise.all(paths.map(read))
  const styles = '<!-- hifi:styles -->', script = '<!-- hifi:script -->'
  if (html.split(styles).length !== 2 || html.split(script).length !== 2 || html.indexOf(styles) > html.indexOf(script))
    throw Error('Expected one styles slot followed by one script slot')
  if (/<\/style\b/i.test(css) || /<\/script\b/i.test(js))
    throw Error('Escape literal closing tags in CSS or JS before inlining')
  const result = (await includeLibraries(paint(html))).replace(script, () => '<script>\n' + js + '\n</script>')
                     .replace(styles, () => '<style>\n' + css + '\n</style>')
  check(result)
  await mkdir(dirname(dest), {recursive:true})
  const canonical = await realpath(dest).catch(() => dest)
  if ((await Promise.all(paths.map(p => realpath(p)))).includes(canonical))
    throw Error('Keep sources separate from output')
  await writeFile(dest, result, {flag: force ? 'w' : 'wx'})
  console.log('Packed ' + dest)
}
main(process.argv.slice(2)).catch(error => {
  console.error(error.code === 'EEXIST' ? 'Output exists. Choose another name or use --force.' : error.message)
  process.exitCode = 1
})
