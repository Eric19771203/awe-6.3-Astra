const $=s=>document.querySelector(s);
const node=(tag,classes='',s='')=>{const n=document.createElement(tag);n.className=classes;n.textContent=s;return n;};
const safe=url=>{if(typeof url!=='string'||!url.trim())return '';try{let x=new URL(url,location.href);return x.protocol==='https:'||x.origin===location.origin?x.href:'';}catch{return '';}};
const addLink=(p,label,url)=>{url=safe(url);if(!url)return;const a=node('a','',label);a.target='_blank';a.rel='noopener noreferrer';a.href=url;p.append(a);return a;};
const lab={video:'视频',interactive:'可玩 3D',model:'建模演示'};
const playLab={video:'▶ 播放',interactive:'▷ 打开场景',model:'▶ 看演示'};
let data=[],filter='all',dialog=$('#dialog');
const dateFmt=new Intl.DateTimeFormat('zh-CN',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Tokyo'});
const dateStr=s=>s&&!Number.isNaN(new Date(s).valueOf())?dateFmt.format(new Date(s))+' JST':'日期未确认';
function show(c){
 $('#dtitle').textContent=c.title;$('#dtag').textContent=lab[c.kind]+' / '+c.author;
 const player=$('#player'),links=$('#links'),info=$('#info'),status=$('#dstatus');
 player.replaceChildren();links.replaceChildren();info.replaceChildren();
 const url='', watch=safe(c.watch), preview='';
 if(url||preview){
   const video=node('video');video.controls=true;video.playsInline=true;video.preload='metadata';
   if(c.poster)video.poster=safe(c.poster);
   video.src=preview||url;player.append(video);
   if(preview){
     status.textContent='这是站内静音画面预览。';
     if(url)addLink(status,' 观看完整视频',url);
   }else status.textContent='点播放器开始观看。若源站限制内嵌，可在新标签页打开成品。';
   video.addEventListener('error',()=>{
      if(preview&&video.getAttribute('src')===url){video.src=preview;status.textContent='完整版在当前网络加载失败。已切回预览，也可以打开成品页。';}
      else status.textContent='这个视频源在当前网络加载失败。可以试下方的成品或 X 原帖。';
   });
 } else {
   status.textContent=c.kind==='interactive'?'此作品在作者网站运行，打开后可直接操作。':'点击下方原作者入口观看作品；本站不重新托管视频。';
   if(c.poster){const img=node('img');img.src=safe(c.poster);img.alt=c.title;img.referrerPolicy='no-referrer';img.loading='lazy';img.style.cssText='width:100%;max-height:39vh;object-fit:contain';player.append(img);}
 }
 for(const [label,body] of [['工具与入口',c.tools||'未公开'],['提示词 · '+(c.promptStatus||'未公开'),c.prompt||'作者未公开完整原文。'],['怎样复现',c.how||'以作者发布的实现和素材为准。']]){
  const item=node('div','detail'),p=node('p');p.append(node('strong','',label+'：'),document.createTextNode(body));item.append(p);info.append(item);
 }
 addLink(links,c.kind==='interactive'?'进入可玩场景':'打开成品',watch||url||c.x); if(url&&watch&&watch!==url)addLink(links,'直接打开视频',url);
 if(c.mediaSource&&c.mediaSource!==c.watch)addLink(links,'打开原作者视频',c.mediaSource);
 addLink(links,'X 原帖',c.x);if(c.source&&c.source!==c.watch)addLink(links,'作者资料 / 核验来源',c.source);
 if(c.relatedVideo){addLink(links,c.relatedVideo.label,c.relatedVideo.href);addLink(links,'旧时版 X 原帖',c.relatedVideo.x);}
 if(c.relatedCase)addLink(links,c.relatedCase.label,c.relatedCase.href);
 if(c.relatedSource)addLink(links,c.relatedSource.label,c.relatedSource.href);
 dialog.showModal();
}
function card(c,i){
 const art=node('article','card'),stage=node('button','stage');stage.type='button';stage.setAttribute('aria-label',playLab[c.kind]+' · '+c.title);
 const pat=node('div','pattern');pat.style.setProperty('filter','hue-rotate('+((i*29)%160)+'deg)');
 stage.append(pat,node('span','tiletitle',c.author),node('span','badge',lab[c.kind]),node('span','play',playLab[c.kind]));
 if(safe(c.poster)){
   const img=node('img');img.alt='';img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';
   img.addEventListener('load',()=>stage.classList.add('has-media'),{once:true});
   img.addEventListener('error',()=>img.remove(),{once:true});img.src=safe(c.poster);stage.prepend(img);
 }
 stage.addEventListener('click',()=>show(c));
 const body=node('div','body');body.append(node('h2','',c.title),node('div','eyebrow',c.author+' · '+dateStr(c.date)),node('p','tags',c.tools||c.promptStatus||'作者未列技术细节'));
 art.append(stage,body);return art;
}
function render(){
 const q=$('#search').value.trim().toLowerCase();
 const matches=data.filter(c=>(filter==='all'||c.kind===filter||(filter==='video'&&c.kind==='model'))&&(!q||[c.title,c.author,c.tools,c.how,c.prompt].join(' ').toLowerCase().includes(q)));
 $('#results').textContent=matches.length===data.length?'全部 '+matches.length+' 个作品':matches.length+' 个匹配作品';
 $('#grid').replaceChildren(...matches.map(card));
 if(!matches.length)$('#grid').append(node('p','empty','没有匹配作品。试试改短关键词，或切回「全部」。'));
}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render();}));
$('#search').addEventListener('input',render);
$('#close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>$('#player').replaceChildren());
try {
 const r=await fetch('./cases.json',{cache:'no-cache'}); if(!r.ok)throw new Error(r.status);
 const x=await r.json();data=x.cases;
 $('#count').textContent=data.length;$('#timestamp').textContent='最近核查 '+dateStr(x.checked);
 render();
} catch {
 $('#results').textContent='展廊数据暂未加载。'; $('#grid').append(node('p','empty','请刷新再试。若在本机，请通过 HTTP 服务打开。'));
}
