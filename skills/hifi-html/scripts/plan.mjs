#!/usr/bin/env node
import {readFile,access} from 'node:fs/promises'
import {themes} from './theme.mjs'
const args=process.argv.slice(2)
const scenes=JSON.parse(await readFile(new URL('../assets/scenes.json',import.meta.url),'utf8'))
function flag(name){
 const i=args.indexOf(name)
 if(i<0)return
 if(!args[i+1]||args[i+1].startsWith('--'))throw Error('Missing value for '+name)
 return args.splice(i,2)[1]
}
const chosen=flag('--theme'),specific=flag('--scene')
if(args.includes('--list')){
 console.log('Scenes:',scenes.map(s=>s.id).join(' '),'\nThemes:',Object.keys(themes).join(' '));process.exit()
}
const text=args.join(' ').trim().toLowerCase()
if(!text||args.some(a=>a.startsWith('--'))||chosen&&!Object.hasOwn(themes,chosen)||specific&&!scenes.some(s=>s.id===specific)){
 console.error('Usage: node plan.mjs "brief" [--theme KEY] [--scene KEY] | --list')
 process.exit(2)
}
function score(rule){
 return rule.match.split('|').reduce((n,w)=>{
  const key=w.toLowerCase()
  const yes=/^[a-z]+$/.test(key)?new RegExp('\\b'+key+'\\b').test(text):text.includes(key)
  return yes?n+Math.min(6,key.length):n
 },0)
}
const matches=scenes.filter(s=>score(s)>0).sort((a,b)=>score(b)-score(a))
const scene=scenes.find(s=>s.id===specific)||matches[0]||{id:'general',name:'通用',theme:'minimal',starter:'custom',flow:'从用户主任务推导页面和结果',check:'验证主流程、取消、空结果与恢复'}
const explicit=Object.keys(themes).find(k=>text.includes(themes[k].name.toLowerCase())||new RegExp('\\b'+k+'\\b').test(text))
const suggest=Object.keys(themes).sort((a,b)=>score(themes[b])-score(themes[a]))[0]
const style=chosen||explicit||(score(themes[suggest])?suggest:scene.theme)
let starter=scene.starter
if(starter==='console')try{await access(new URL('../assets/console/index.html',import.meta.url))}catch{starter='custom'}
const pages=/多页|跨页|订单详情|路由|multi.?page|routing|列表.{0,5}详情/.test(text)||starter==='roam'
console.log(JSON.stringify({scene:scene.id,label:scene.name,alternatives:matches.filter(s=>s!==scene).slice(0,2).map(s=>s.id),
 theme:style,layout:themes[style].layout,slot:'<!-- hifi:theme '+style+' -->',starter,
 navigation:pages?'hash routes + shared state':'single view + local transitions',flow:scene.flow,acceptance:scene.check},null,2))
