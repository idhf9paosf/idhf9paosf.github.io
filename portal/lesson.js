const wide=matchMedia('(min-width: 1024px)')
wide.onchange=()=>{if(route==='ml')render()}

function refineLesson(){
 document.body.classList.add('lesson')
 const number=entries.indexOf(current)+1
 const references=current.ref
 $('.time').remove()
 $('.crumb').insertAdjacentHTML('beforeend',references?'　›　延伸阅读':'　›　基础课程')
 const links=all('aside a')
 if(current.course!=='机器学习')$('aside b').textContent='章节目录'
 if(current.course==='机器学习'&&entries.length===7&&entries[6].ref){
  $('aside b').textContent='基础概念'
  links[3].insertAdjacentHTML('beforebegin','<hr><b>算法与应用</b>')
 }
 const refIndex=entries.findIndex(e=>e.ref)
 if(refIndex>0)links[refIndex].insertAdjacentHTML('beforebegin','<hr><b>延伸阅读</b>')
 $('aside').insertAdjacentHTML('beforeend','<button class="fold" aria-label="收起目录" title="收起目录">‹</button>')
 $('.fold').onclick=e=>{
  const folded=document.body.classList.toggle('compact')
  const b=e.currentTarget
  b.textContent=folded?'›':'‹'
  b.title=folded?'展开目录':'收起目录'
  b.setAttribute('aria-label',b.title)
 }
 all('.rail button').forEach((b,i)=>b.title=['页面信息','本页大纲','参与讨论'][i])
 all('footer a').forEach(a=>{
  const target=entries.find(e=>e.url===a.hash)
  const prev=entries.indexOf(target)<number-1
  a.innerHTML=prev?'上一篇<br><strong>←　'+target.title+'</strong>':'下一篇<br><strong>'+target.title+'　→</strong>'
 })
 all('.body table').forEach(table=>{
  const wrap=document.createElement('div')
  wrap.className='table-wrap'
  table.before(wrap)
  wrap.append(table)
 })
 if(references&&current.course==='机器学习'&&all('.body ul li').length===6&&all('.body ul li').every(li=>/^0[1-6](、0[1-6])*　/.test(li.textContent))&&entries.length===7){
  const list=$('.body ul')
  list.className='sources'
  const items=Array.from(list.children)
  const split=document.createElement('ul')
  split.className='sources'
  split.append(...items.slice(3))
  list.before(Object.assign(document.createElement('h3'),{textContent:'基础概念与工程实践'}))
  list.after(Object.assign(document.createElement('h3'),{textContent:'算法、评估与检索'}),split)
  items.forEach(li=>{
   const prefix=li.firstChild
   const ids=prefix.textContent.trim().split('、')
   const group=document.createElement('span')
   ids.forEach(id=>{
    const entry=entries[Number(id)-1]
    group.append(Object.assign(document.createElement('a'),{href:entry.url,title:entry.title,textContent:id}))
   })
   prefix.replaceWith(group)
  })
 }
 const images=all('.body img')
 images.forEach((img,i)=>setupDiagram(img,images.length===1?number:number+'-'+(i+1)))
 const headings=all('.body h3')
 headings.forEach((h,i)=>{
  h.id='topic-'+(i+1)
  h.insertAdjacentHTML('beforeend','<a href="'+current.url+'/'+h.id+'" aria-label="本节链接" title="本节链接"><svg viewBox="0 0 24 24"><path d="M10 7H7a5 5 0 0 0 0 10h3m4 0h3a5 5 0 0 0 0-10h-3M8 12h8"/></svg></a>')
 })
 const last=headings.at(-1)
 if(last?.textContent==='做完再看'&&headings.at(-2)?.textContent==='动手做一次'){
  const lab=document.createElement('div')
  lab.className='lab'
  const prompt=headings.at(-2)
  const solution=document.createElement('details')
  solution.innerHTML='<summary>做完再看</summary>'
  last.before(solution)
  while(last.nextElementSibling&&last.nextElementSibling.tagName!=='HR')solution.append(last.nextElementSibling)
  last.remove()
  prompt.before(lab)
  while(lab.nextElementSibling&&lab.lastElementChild!==solution)lab.append(lab.nextElementSibling)
  if(lab.nextElementSibling?.tagName==='HR')lab.nextElementSibling.remove()
  return
 }
 const answer=$('.body details')
 if(answer&&last?.textContent.startsWith('纸上实验')){
  const lab=document.createElement('div')
  lab.className='lab'
  last.before(lab)
  while(lab.nextElementSibling&&lab.lastElementChild!==answer)lab.append(lab.nextElementSibling)
 }
}
function setupDiagram(img,number){
 const caption=current.course==='机器学习'&&number===1&&img.alt==='同一输入，三种不同目标'?'同一段录音，分别用师傅的判断、检查结果和后续记录作为学习目标。':img.alt?img.alt+'。':''
 const figure=document.createElement('figure')
 const parent=img.parentElement
 const block=parent.matches('p')&&parent.children.length===1&&!parent.textContent.trim()
 if(block)parent.before(figure)
 else img.before(figure)
 figure.innerHTML='<button class="diagram" aria-label="放大插图"></button><figcaption><b>图 '+number+'.</b> </figcaption>'
 figure.querySelector('figcaption').append(caption)
 const button=figure.querySelector('button')
 img.removeAttribute('tabindex')
 img.onclick=img.onkeydown=null
 button.append(img)
 if(block)parent.remove()
 button.onclick=()=>{
  popup('<div class="zoom"><button aria-label="缩小">−</button><span>100%</span><button aria-label="放大">＋</button></div><div class="viewport"></div>')
  $('.viewport').append(img.cloneNode())
  let scale=1
  all('.zoom button').forEach((b,i)=>b.onclick=()=>{
   scale=Math.max(1,Math.min(3,scale+(i ? 0.5 : -0.5)))
   $('.viewport img').style.width=scale*100+'%'
   $('.zoom span').textContent=scale*100+'%'
  })
 }
}
function jumpToTopic(){
 const match=location.hash.match(/^#ml\/[^/]+\/topic-(\d+)$/)
 if(!match)return
 const target=all('.body h3')[Number(match[1])-1]
 const img=$('.body img')
 if(!target)return
 if(img&&!img.complete)img.addEventListener('load',()=>target.scrollIntoView(),{once:true})
 else target.scrollIntoView()
}
function refinePanel(n,s){
 if(n===0){
  $('section b').firstChild.textContent='页面信息'
  $('.info').innerHTML='<div class="contents"><h4>本页内容</h4></div><p>'+icon('clock')+' 预计阅读时间：'+current.time+' 分钟</p><p>最后更新：'+current.date+'</p>'
  ;[$('h1'),...all('.body h3')].forEach((h,i)=>{
   const a=document.createElement('button')
   a.textContent=h.textContent
   a.onclick=()=>{
    if(innerWidth<1280)panel(-1)
    if(i)h.scrollIntoView()
    else window.scrollTo(0,0)
   }
   $('.contents').append(a)
  })
  highlightTopic()
 }
 if(n===1){
  $('section b').firstChild.textContent='本页大纲'
  highlightTopic()
 }
}
function highlightTopic(){
 if(!document.body.classList.contains('lesson')||mode>1||mode<0)return
 const hs=all('.body h3')
 const active=scrollY+innerHeight>=document.documentElement.scrollHeight-2?hs.length-1:hs.findLastIndex(h=>h.getBoundingClientRect().top<=110)
 all('.contents button').forEach((b,i)=>b.classList.toggle('here',i===active+1))
 all('section>button').forEach((b,i)=>b.classList.toggle('here',i===active))
}
addEventListener('scroll',highlightTopic,{passive:true})
