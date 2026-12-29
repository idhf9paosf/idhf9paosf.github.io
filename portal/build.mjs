import {readFileSync as read,writeFileSync as write,cpSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {posix as path} from 'node:path'
import {marked} from 'marked'
import katex from 'marked-katex-extension'
import hljs from 'highlight.js/lib/common'

const dest=process.env.PORTAL_OUTPUT||'../docs'
const packs=JSON.parse(execFileSync('python3',['import_zip.py',dest],{maxBuffer:256*1024**2}))
const hash=s=>createHash('sha256').update(s).digest('hex').slice(0,12)
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
marked.use(katex({throwOnError:false,trust:false,maxSize:30,maxExpand:500,nonStandard:true}))
marked.use({renderer:{
 html({text}){return esc(text)},
 code({text,lang}){
  if(!lang||!hljs.getLanguage(lang))return '<pre><code>'+esc(text)+'</code></pre>'
  return '<pre><code class="hljs">'+hljs.highlight(text,{language:lang}).value+'</code></pre>'
 }
}})
const chapters=[]
for(const {name,pages,images} of packs){
 const legacy=name==='机器学习'
 const urls=new Map()
 for(const p of pages){
  const id=path.basename(p.path).match(/^(\d+)[_.、 -]/)?.[1]
  const key=p.ref?'ref':id?String(Number(id)):hash(p.path)
  const url='#ml/'+(legacy?(p.ref?'7':key==='7'?'ml-7':key):hash(name)+'-'+key)
  if([...urls.values()].includes(url))throw Error(name+' 章节编号重复：'+p.path)
  urls.set(p.path,url)
 }
 for(const p of pages){
  const heading=p.body.match(/^#{1,6}\s+([^\n]+)/)
  const title=heading?.[1].replace(/^\d+[_.、\s-]+/,'').trim()||p.stem
  const body=heading?p.body.slice(heading[0].length).trim():p.body
  const html=marked.parse(body,{walkTokens(token){
   if(!['link','image'].includes(token.type))return
   const href=token.href
   if(/^https?:\/\//i.test(href)||token.type==='link'&&/^(mailto:|#)/i.test(href))return
   const file=path.join(path.dirname(p.path),decodeURIComponent(href.split('#')[0])).normalize('NFC')
   const target=token.type==='image'?images[file]:urls.get(file)||images[file]
   if(!target)throw Error(p.path+' 无法解析链接或图片 '+href)
   token.href=target
  }})
  chapters.push({course:esc(name),url:urls.get(p.path),title:esc(title),ref:p.ref,date:p.date,html,time:Math.max(1,Math.ceil(body.length/350))})
 }
 console.log(name,pages.length,'pages')
}
for(const file of ['style.css','app.js','lesson.js','art.svg'])cpSync(file,dest+'/'+file)
for(const file of ['katex.min.css','fonts'])cpSync('node_modules/katex/dist/'+file,dest+'/'+file,{recursive:true})
cpSync('node_modules/highlight.js/styles/github.min.css',dest+'/highlight.css')
const js='const chapters='+JSON.stringify(chapters)
write(dest+'/data.js',js)
write(dest+'/index.html',read('index.html','utf8').replace('data.js','data.js?v='+hash(js)))
