#!/usr/bin/env node
// Offline installer. Only copies the bundled skill to a new directory.
import { cp, mkdir, access } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
const source = fileURLToPath(new URL('./skills/hifi-html/', import.meta.url))
const [agent, scope, ...rest] = process.argv.slice(2)
if (!['codex','claude'].includes(agent) || (scope && scope !== '--project') || rest.length) {
  console.error('Usage: node install.mjs codex|claude [--project]')
  process.exit(2)
}
const root = scope ? process.cwd() : homedir()
const parent = join(root,agent==='codex'?'.agents':'.claude','skills')
const target = join(parent,'hifi-html')
try {
  await access(join(source,'SKILL.md'))
  await mkdir(parent,{recursive:true})
  await mkdir(target)
  for (const file of ['SKILL.md','agents','assets','references','scripts']) {
    await cp(join(source,file),join(target,file),{recursive:true,force:false,errorOnExist:true})
  }
  console.log('Installed: ' + target)
} catch (e) {
  console.error(e.code==='EEXIST'?'Existing destination preserved: '+target:e.message)
  process.exitCode=1
}
