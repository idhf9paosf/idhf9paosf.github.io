import {readFileSync as read,writeFileSync as write,readdirSync,cpSync} from 'node:fs'
import {marked} from 'marked'
const chapters=[...readdirSync('章节').filter(f=>f.endsWith('.md')).sort().map(f=>'章节/'+f),'参考资料.md'].map(file=>{
 const [heading,...lines]=read(file,'utf8').split('\n')
 const title=heading.replace(/^#+\s*(\d+\s*)?/,'')
 const body=lines.join('\n').replaceAll('../images/','images/')
 return {title,html:marked.parse(body),time:Math.ceil(body.length/350)}
})
for(const file of ['index.html','style.css','app.js','lesson.js','art.svg','images'])cpSync(file,'../docs/'+file,{recursive:true})
write('../docs/data.js','const chapters='+JSON.stringify(chapters))
