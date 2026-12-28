const wide=matchMedia('(min-width: 1024px)')
wide.onchange=()=>{if(route==='ml'&&current===entries[0])render()}

function refineLesson(){
 document.body.classList.add('lesson')
 $('.time').remove()
 $('.crumb').insertAdjacentHTML('beforeend','　›　基础课程')
 const links=all('aside a')
 $('aside b').textContent='基础概念'
 links[3].insertAdjacentHTML('beforebegin','<hr><b>算法与应用</b>')
 links[6].insertAdjacentHTML('beforebegin','<hr><b>延伸阅读</b>')
 $('aside').insertAdjacentHTML('beforeend','<button class="fold" aria-label="收起目录" title="收起目录">‹</button>')
 $('.fold').onclick=e=>{
  const folded=document.body.classList.toggle('compact')
  const b=e.currentTarget
  b.textContent=folded?'›':'‹'
  b.title=folded?'展开目录':'收起目录'
  b.setAttribute('aria-label',b.title)
 }
 all('.rail button').forEach((b,i)=>b.title=['页面信息','本页大纲','参与讨论'][i])
 const img=$('.body img')
 img.parentElement.outerHTML='<figure><button class="diagram" aria-label="放大插图">'+img.outerHTML+'</button><figcaption><b>图 1.</b> 同一段录音，分别用师傅的判断、检查结果和后续记录作为学习目标。</figcaption></figure>'
 $('.diagram img').removeAttribute('tabindex')
 $('.diagram').onclick=()=>{
  popup('<div class="zoom"><button aria-label="缩小">−</button><span>100%</span><button aria-label="放大">＋</button></div><div class="viewport"><img src="images/01.png" alt="同一输入，三种不同目标"></div>')
  let scale=1
  all('.zoom button').forEach((b,i)=>b.onclick=()=>{
   scale=Math.max(1,Math.min(3,scale+(i ? 0.5 : -0.5)))
   $('.viewport img').style.width=scale*100+'%'
   $('.zoom span').textContent=scale*100+'%'
  })
 }
 const headings=all('.body h3')
 headings.forEach((h,i)=>{
  h.id='topic-'+(i+1)
  h.insertAdjacentHTML('beforeend','<a href="#ml/1/'+h.id+'" aria-label="本节链接" title="本节链接"><svg viewBox="0 0 24 24"><path d="M10 7H7a5 5 0 0 0 0 10h3m4 0h3a5 5 0 0 0 0-10h-3M8 12h8"/></svg></a>')
 })
 const lab=document.createElement('div')
 lab.className='lab'
 const last=headings.at(-1)
 last.before(lab)
 lab.append(last,last.nextElementSibling,$('details'))
 $('footer a').innerHTML='下一篇<br><strong>世界的数字化　→</strong>'
}
function jumpToTopic(){
 const match=location.hash.match(/^#ml\/1\/topic-(\d+)$/)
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
  $('.info').innerHTML='<div class="contents"><h4>本页内容</h4></div><p>'+icon('clock')+' 预计阅读时间：'+current.time+' 分钟</p><p>最后更新：2026-12-28</p>'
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
