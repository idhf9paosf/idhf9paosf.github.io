const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const repo='https://github.com/idhf9paosf/idhf9paosf.github.io'
const paths={
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6',
 theme:'M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z',
 book:'M6 3h12v18l-6-4-6 4Z',copy:'M9 8h11v13H9zM5 16H3V3h11v2',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l5 3',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 11v5M12 7v.5',
 list:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',
 chat:'M3 3h18v14H9l-6 5zM7 8h10M7 12h6',
 doc:'M5 2h9l5 5v15H5ZM14 2v6h5M9 12h6M9 16h6',
 layers:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
 chip:'M5 5h14v14H5ZM9 9h6v6H9ZM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3',
 code:'M7 6l-6 6 6 6M17 6l6 6-6 6M15 2L9 22',
 tool:'M21 6l-5 5-3-3 5-5A6 6 0 0 0 10 11L2 19l3 3 8-8A6 6 0 0 0 21 6Z'
}
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
const nav={'':'首页',ml:'知识库',blog:'博客',projects:'项目',about:'关于我'}
const courses=[...new Set(chapters.map(c=>c.course))]
const byCourse=name=>chapters.filter(c=>c.course===name)
const categories=courses.map(name=>{
 const pages=byCourse(name)
 return ['layers',name,name==='机器学习'?'从真实案例出发，理解机器学习的基本概念、算法和应用。':pages.filter(p=>!p.ref).length+' 章 · '+pages[0].title,pages[0].url]
})
for(const [iconName,name,desc] of [['chip','嵌入式开发','硬件接口、单片机和嵌入式系统。'],['tool','开发工具','开发环境配置与工程实践。']]){
 if(!courses.includes(name))categories.push([iconName,name,desc,''])
}
const rows=(items)=>items.map(x=>'<a class="row" href="'+x.url+'">'+icon('doc')+'<span>'+x.title+'</span><small>'+x.date+'</small></a>').join('')
let entries=chapters
let posts=[],current,mode,route
const main=$('main'),dialog=$('dialog')
$('#search').innerHTML=icon('search')+'<span>搜索</span><kbd>/</kbd>'
$('#theme').innerHTML=icon('theme')
document.body.classList.toggle('dark',localStorage.theme==='dark')
$('#theme').onclick=()=>localStorage.theme=document.body.classList.toggle('dark')?'dark':'light'
function home(){
 return '<div class="wrap"><div class="hero"><div><h1>你好，我是 idhf9paosf</h1><p>在这里分享技术实践、学习笔记和开源项目。</p><a class="btn primary" href="#ml">进入知识库 →</a><a class="btn" href="#projects">查看项目</a></div><img src="art.svg" alt=""></div><h2>知识分类</h2><div class="cards">'+categories.map(([k,t,d,u])=>'<a '+(u?'href="'+u+'"':'')+'><b>'+icon(k)+t+'</b><div>'+d+(u?'':'（筹备中）')+'</div></a>').join('')+'</div><h2><a class="more" href="#blog">查看全部 →</a>最新文章</h2>'+rows(chapters.filter(p=>!p.ref).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,3))+'</div>'
}
function render(){
 document.body.classList.remove("lesson","compact")
 dialog.close()
 const [key,num]=location.hash.slice(1).split('/')
 route=Object.hasOwn(nav,key)?key:''
 $('nav').innerHTML=Object.entries(nav).map(([k,t])=>'<a href="#'+k+'" class="'+(route===k?'active':'')+'">'+t+'</a>').join('')
 document.title=nav[route]+' · idhf9paosf'
 window.scrollTo(0,0)
 if(route==='ml')return reader(num)
 if(!route){main.innerHTML=home();return}
 let content=route==='blog'?courses.map(name=>'<h2>'+name+'</h2>'+rows(byCourse(name))).join('')+(posts.length?'<h2>其他文章</h2>'+rows(posts):''):route==='projects'?'<h2>个人知识库</h2><p>用 Markdown 整理学习笔记，通过 GitHub Pages 发布。</p><a href="'+repo+'">查看源代码 ↗</a>':'<p>你好，我是 idhf9paosf。在这里分享技术实践、学习笔记和开源项目。</p><a href="https://github.com/idhf9paosf">GitHub ↗</a><h2>本机收藏</h2>'+(rows(chapters.filter(x=>localStorage[x.url]))||'暂无收藏')
 main.innerHTML='<div class="wrap"><h1>'+nav[route]+'</h1>'+content+'</div>'
}
const tabs=['信息','大纲','评论']
function reader(i){
 current=chapters.find(c=>c.url==='#ml/'+i)||chapters[0]
 entries=byCourse(current.course)
 document.title=current.title+' · '+current.course
 mode=innerWidth>=1280?0:-1
 main.innerHTML=`<div class="sub"><strong>${current.course}</strong><div><button id="menu">☰ 目录</button><button id="overview">概览</button><a class="active" href="${entries[0].url}">基础课程</a></div></div>
 <div class="layout"><aside><input placeholder="过滤条件" aria-label="过滤目录"><hr><b>${current.course}</b>${entries.map((e,j)=>'<a class="'+(e===current?'selected':'')+'" href="'+e.url+'">'+icon('list')+e.title+'</a>').join('')}</aside>
 <div class="paper"><article><div class="crumb"><a href="#">首页</a>　›　知识库　›　${current.course}</div>
 <div class="title"><h1>${current.title}</h1><button id="save" aria-label="收藏" title="收藏到关于我">${icon('book')}</button><button id="copy" aria-label="复制链接" title="复制链接">${icon('copy')}</button></div>
 <div class="time">${icon('clock')} 预计阅读时间：${current.time} 分钟</div>
 <div class="body">${current.html}</div><footer></footer></article></div>
 <div class="rail">${tabs.map((t,n)=>'<button>'+icon(['info','list','chat'][n])+t+'</button>').join('')}</div><section></section></div>`
 const index=entries.indexOf(current)
 $('footer').innerHTML=[index-1,index+1].map((n,j)=>entries[n]?'<a href="'+entries[n].url+'">'+(j?'下一篇 →':'← 上一篇')+'<br>'+entries[n].title+'</a>':'<span></span>').join('')
 all('.body blockquote').filter(b=>b.textContent.trim().startsWith('核对思路')).forEach(b=>b.outerHTML='<details><summary>核对思路</summary>'+b.innerHTML.replace('核对思路　','')+'</details>')
 all('.body h1,.body h2,.body h4,.body h5,.body h6').forEach(h=>{
  const heading=document.createElement('h3')
  heading.innerHTML=h.innerHTML
  h.replaceWith(heading)
 })
 all('.body img').forEach(img=>{img.tabIndex=0;img.onclick=()=>popup(img.outerHTML);img.onkeydown=e=>{if(e.key==='Enter')img.click()}})
 $('aside input').oninput=e=>all('aside a').forEach(a=>a.hidden=!a.textContent.includes(e.target.value.trim()))
 $('#menu').onclick=()=>{$('aside').classList.toggle('open');panel(-1)}
 $('#overview').onclick=()=>popup('<h2>'+current.course+'</h2>'+rows(entries)+'<h2>全部课程</h2>'+rows(courses.map(name=>({title:name,url:byCourse(name)[0].url,date:byCourse(name).filter(c=>!c.ref).length+' 章'}))))
 const save=$('#save')
 save.classList.toggle('marked',!!localStorage[current.url])
 save.onclick=()=>{if(save.classList.toggle('marked'))localStorage[current.url]='1';else localStorage.removeItem(current.url);toast(localStorage[current.url]?'已加入本机收藏':'已取消收藏')}
 $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);toast('链接已复制')}catch{popup('<input readonly value="'+location.origin+location.pathname+current.url+'">')}}
 all('.rail button').forEach((b,n)=>b.onclick=()=>{$('aside').classList.remove('open');panel(mode===n?-1:n)})
 if(wide.matches) refineLesson()
 panel(mode)
 jumpToTopic()
}
function panel(n){
 mode=n
 const s=$('section')
 s.hidden=n<0
 all('.rail button').forEach((b,i)=>b.classList.toggle('selected',i===n))
 if(n<0)return
 s.innerHTML='<b>'+tabs[n]+'<button aria-label="关闭">×</button></b>'
 $('section button').onclick=()=>panel(-1)
 if(!n)s.insertAdjacentHTML('beforeend','<div class="info"><img src="art.svg" alt="">更新于 2026 年 12 月 28 日</div>')
 if(n===1){
 let hs=all('.body h3')
 if(!hs.length)s.append('本页没有小标题')
 hs.forEach(h=>{let a=document.createElement('button');a.textContent=h.textContent;a.onclick=()=>{if(innerWidth<1280)panel(-1);h.scrollIntoView()};s.append(a)})
 }
 if(document.body.classList.contains("lesson")) refinePanel(n,s)
 if(n===2)s.insertAdjacentHTML('beforeend','<p>通过 GitHub Issues 讨论本章。</p><a href="'+repo+'/issues?q='+encodeURIComponent(current.title)+'">查看讨论 ↗</a><a href="'+repo+'/issues/new?title='+encodeURIComponent('【'+current.title+'】')+'">发起讨论 ↗</a>')
}
function toast(t){$('output').textContent=t;setTimeout(()=>$('output').textContent='',1800)}
function popup(html){dialog.innerHTML='<button aria-label="关闭">×</button>'+html;dialog.querySelector('button').onclick=()=>dialog.close();dialog.showModal()}
$('#search').onclick=()=>{
 popup('<input placeholder="搜索文章和章节正文"><div></div>')
 const input=$('dialog input')
 input.oninput=()=>$('dialog div').innerHTML=rows([...chapters,...posts].filter(x=>(x.title+(x.html||'').replace(/<[^>]*>/g,'')).toLowerCase().includes(input.value.trim().toLowerCase())))||'没有匹配的文章'
 input.focus();input.oninput()
}
document.onkeydown=e=>{if(e.key==='/'&&!dialog.open&&e.target.tagName!=='INPUT'){e.preventDefault();$('#search').click()}if(e.key==='Escape'&&!dialog.open){$('aside')?.classList.remove('open');if(route==='ml')panel(-1)}}
document.onclick=e=>{if(e.target.closest('a')){dialog.close();$('aside')?.classList.remove('open')}else if(!e.target.closest('aside,#menu'))$('aside')?.classList.remove('open')}
onhashchange=render
render()
fetch('postList.json').then(r=>r.json()).then(data=>{
 const {P1: archivedMaintenancePost,...published}=data
 posts=Object.values(published).filter(x=>x.postUrl?.startsWith('post/')).map(x=>({title:x.postTitle.replaceAll('&','&amp;').replaceAll('<','&lt;'),url:encodeURI(decodeURI(x.postUrl)),date:x.createdDate}))
 if(route==='blog')render()
})
