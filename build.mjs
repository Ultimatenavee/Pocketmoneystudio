import { build } from 'esbuild'
import { readFileSync, writeFileSync } from 'node:fs'
import { renderToString } from 'react-dom/server'
import { createElement } from 'react'

const common={bundle:true,jsx:'automatic',target:'es2020',legalComments:'inline'}
const server=await build({...common,entryPoints:['src/site.jsx'],platform:'node',packages:'external',format:'esm',write:false})
const file='./node_modules/.pocket-render.mjs'
writeFileSync(file,server.outputFiles[0].text)
const {Site}=await import(file)
const view=renderToString(createElement(Site))
const html=readFileSync('src/shell.html','utf8').replace('<!--landing-->',()=>view)
writeFileSync('index.html',html)
await build({...common,entryPoints:['src/start.jsx'],outfile:'app.js',minify:true,define:{'process.env.NODE_ENV':'"production"'}})

