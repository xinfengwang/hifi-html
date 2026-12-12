import {readFile} from 'node:fs/promises'
export const themes=JSON.parse(await readFile(new URL('../assets/themes.json',import.meta.url),'utf8'))
export function paint(html) {
 const tags=[...html.matchAll(/<!--\s*hifi:theme\b([\s\S]*?)-->/g)]
 if(!tags.length)return html
 const [tag,body]=tags[0], [key,scope,...rest]=body.trim().split(/\s+/)
 if(tags.length!==1||!Object.hasOwn(themes,key)||rest.length||(scope&&scope!=='all')||html.indexOf(tag)>html.indexOf('<!-- hifi:styles -->'))
   throw Error('Expected one hifi:theme KEY [all] declaration before styles')
 const list=scope?[key,...Object.keys(themes).filter(k=>k!==key)]:[key]
 const css=list.map(k=>{
   const vars=Object.entries(themes[k].tokens).map(([name,v])=>'--hf-'+name+':'+v).join(';')
   return (k===key?':root,':'')+'html[data-theme="'+k+'"]{'+vars+'}'
 }).join('\n')
 return html.replace(tag,()=>'<style data-hifi="tokens">'+css+'\n@media(prefers-reduced-motion:reduce){html[data-theme],:root{--hf-duration:0ms!important}}</style>')
}
