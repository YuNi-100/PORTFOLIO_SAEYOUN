'use strict';
const projects=window.PORTFOLIO_PROJECTS || [];
const catLabels={all:'전체',team:'팀 프로젝트',video:'영상 · 모션',ai:'AI · 기획',web:'웹 · 개발',data:'데이터 분석',journal:'기사 · 기획',yuni:'YuNi 영상'};
const catEnglish={team:'Team Project',video:'Video Content',ai:'AI Project',web:'Web Service',data:'Data Analysis',journal:'Journalism'};
const qs=(x,root=document)=>root.querySelector(x);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const find=id=>projects.find(p=>p.id===id);const art=p=>p.art||'<strong>'+esc(p.title)+'</strong><small>'+esc(catEnglish[p.type]||'WORK')+'</small>';
const cover=(p)=>`<div class="card-cover"><div class="card-art ${esc(p.graphic||p.type)}" aria-hidden="true">${art(p)}</div>${p.cover?`<img loading="lazy" src="${esc(p.cover)}" alt="${esc(p.coverNote||p.title+' 미리보기')}" data-fallback="true">`:''}<span class="cover-label">${esc(catEnglish[p.type]||p.type)}</span>${p.coverNote?`<span class="cover-note">${esc(p.coverNote)}</span>`:''}<button type="button" class="cover-open" tabindex="-1" ${p.filter?`data-open-filter="${esc(p.filter)}"`:`data-project="${esc(p.id)}"`} aria-label="${esc(p.title)} 자세히 보기">${p.videos?.length?`<span class="cover-play" aria-hidden="true">▶</span>`:''}</button></div>`;
const card=(p,featured=false)=>`<article class="project-card" data-id="${esc(p.id)}">${cover(p)}<div class="card-body"><div class="card-title"><h3>${esc(p.title)}</h3><button type="button" class="card-open" ${p.filter?`data-open-filter="${esc(p.filter)}"`:`data-project="${esc(p.id)}"`} aria-label="${esc(p.title)} 자세히 보기">→</button></div>${featured?'':`<span class="work-status">${esc(p.status||'작업 기록')}</span>`}<p>${esc(p.desc)}</p><div class="tags">${(p.tags||[]).slice(0,featured?4:6).map(t=>`<span>${esc(t)}</span>`).join('')}</div></div></article>`;
const mainWgh=find('futsal');const mainAI=find('studio');
const videoFeature={id:'video-gallery-feature',type:'video',filter:'video',title:'영상 편집 & 콘텐츠 제작',desc:'모션그래픽·타이포그래피·팬 편집·AI 시네마틱 등 영상 제작 결과물과 제작 과정을 함께 기록합니다.',tags:['Premiere Pro','After Effects','기획','편집'],cover:'assets/pentagon-film-frame.png',graphic:'video',art:'<strong>VIDEO<br>STORIES.</strong><small>MOTION · EDITING · AI</small>'};
qs('#featured-grid').innerHTML=[mainWgh,mainAI,videoFeature].map(x=>card(x,true)).join('');
const teamIds=['p1','p2','p3'];const teamSub={p1:'서울시장 모의개표 · 방송 제작',p2:'프론트엔드 · 시각화 · RAG 서비스',p3:'데이터 수집·검수 · AI 영상 공동 제작'};
qs('#team-grid').innerHTML=teamIds.map(id=>{const p=find(id);return `<button type="button" class="team-item" data-project="${id}">${p.cover?`<img src="${esc(p.cover)}" alt="" class="team-thumb" data-fallback="true">`:'<span class="team-thumb no-image">P03</span>'}<span><strong>${esc(p.title)}</strong><small>${esc(teamSub[id])}</small></span><span class="arrow">→</span></button>`}).join('');
const archive=qs('#archive'),grid=qs('#archive-grid'),search=qs('#search'),count=qs('#result-count'),more=qs('#show-more'),empty=qs('#empty-state'),filters=qs('#filters');
let selected='all',limit=12;const perPage=12;
filters.innerHTML=Object.entries(catLabels).map(([key,label])=>`<button type="button" data-filter="${esc(key)}" class="${key==='all'?'active':''}" aria-pressed="${key==='all'}">${esc(label)}${key==='all'?' ('+projects.length+')':key==='yuni'?' ('+projects.filter(p=>p.channel==='YuNi').length+')':''}</button>`).join('');
function filtered(){const q=search.value.trim().toLocaleLowerCase('ko');return projects.filter(p=>(selected==='all'||(selected==='yuni'?p.channel==='YuNi':p.type===selected))&&(!q||[p.title,p.desc,p.detail,p.status,p.channel,...(p.videos||[]).map(v=>v.title),...p.tags,...(p.links||[]).map(x=>x[0])].join(' ').toLocaleLowerCase('ko').includes(q)));}
function render(){const list=filtered();grid.innerHTML=list.slice(0,limit).map(p=>card(p)).join('');count.textContent=list.length+'개 / 전체 '+projects.length+'개 작업물';empty.hidden=list.length>0;more.hidden=list.length<=limit;more.textContent='작업물 더 보기 ('+Math.min(limit,list.length)+' / '+list.length+')';document.querySelectorAll('#filters button').forEach(b=>{const flag=b.dataset.filter===selected;b.classList.toggle('active',flag);b.setAttribute('aria-pressed',String(flag));});watchImages(grid);}
function openArchive(type='all',scroll=true){selected=type;limit=perPage;search.value='';archive.hidden=false;render();if(scroll)archive.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});}
function closeArchive(){archive.hidden=true;qs('#projects').scrollIntoView({behavior:'smooth'});}
qs('#open-archive').addEventListener('click',()=>openArchive());qs('#close-archive').addEventListener('click',closeArchive);
search.addEventListener('input',()=>{limit=perPage;render();});more.addEventListener('click',()=>{limit+=perPage;render();});
filters.addEventListener('click',e=>{const button=e.target.closest('[data-filter]');if(button){selected=button.dataset.filter;limit=perPage;render();}});
const dialog=qs('#project-dialog'),dialogBody=qs('#dialog-body'),close=qs('.dialog-close');let lastFocus=null;
const validVideoId=id=>/^[A-Za-z0-9_-]{11}$/.test(id||'');
const playerList=(p)=>{
 const videos=(p.videos||[]).filter(v=>validVideoId(v.id));
 if(!videos.length)return '';
 const filePreview=window.location?.protocol==='file:';
 return `<div class="project-videos ${videos.every(v=>v.portrait)?'videos-portrait':''}">${videos.map(v=>{
   const title=esc(v.title||p.title),id=esc(v.id);
   const url=`https://www.youtube.com/${v.format==='shorts'?'shorts/':'watch?v='}${id}`;
   const caption=(videos.length>1||v.duration||v.title!==p.title)?`<figcaption>${title}${v.duration?' · '+esc(v.duration):''}</figcaption>`:'';
   const content=filePreview
     ?`<a class="local-video-link" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${title} YouTube에서 재생"><img src="https://img.youtube.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" data-fallback="true"><span>▶ YouTube에서 재생</span></a>`
     :`<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1" title="${title} YouTube 영상" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
   const fallback=filePreview?'':`<a class="youtube-fallback" href="${url}" target="_blank" rel="noopener noreferrer">YouTube에서 열기</a>`;
   return `<figure class="project-video ${v.portrait?'portrait':''}">${caption}<div class="video-frame">${content}</div>${fallback}</figure>`;
 }).join('')}</div>`;
};
function showProject(id,trigger){
 const p=find(id);if(!p)return;
 lastFocus=trigger||document.activeElement;
 qs('#dialog-category').textContent=catLabels[p.type]||'작업물';
 dialogBody.className='dialog-body';
 const videos=playerList(p), links=p.links||[];
 const media=videos||(p.cover?`<img class="dialog-cover" src="${esc(p.cover)}" alt="${esc(p.coverNote||p.title+' 미리보기')}" data-fallback="true">`:'');
 const highlights=p.highlights?.length?`<ul class="detail-highlights">${p.highlights.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:'';
 const detailImages=p.detailImages?.length?`<div class="detail-gallery">${p.detailImages.map(m=>`<figure><img src="${esc(m.src)}" alt="${esc(m.caption)}" loading="lazy" data-fallback="true"><figcaption>${esc(m.caption)}</figcaption></figure>`).join('')}</div>`:'';
 dialogBody.innerHTML=`<h2>${esc(p.title)}</h2><div class="status">${esc(p.status||'작업 기록')}</div>${media}<p>${esc(p.desc)}</p><div class="tags">${(p.tags||[]).map(t=>`<span>${esc(t)}</span>`).join('')}</div><p class="dialog-label"><strong>작업 내용 · 기여 범위</strong></p><p>${esc(p.detail||'')}</p>${highlights}${detailImages}${links.length?`<div class="dialog-label"><strong>관련 결과물</strong></div><div class="dialog-links">${links.map(([label,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} <span aria-hidden="true">↗</span></a>`).join('')}</div>`:''}`;
 watchImages(dialogBody);
 dialog.showModal();dialog.scrollTop=0;close.focus();
}
close.addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});dialog.addEventListener('close',()=>{dialogBody.querySelectorAll('iframe').forEach(frame=>frame.remove());lastFocus?.focus();});
document.addEventListener('click',e=>{const project=e.target.closest('[data-project]');const filter=e.target.closest('[data-open-filter]');if(project)showProject(project.dataset.project,project);else if(filter)openArchive(filter.dataset.openFilter);});
const menu=qs('.menu-toggle'),nav=qs('.nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','메뉴 열기');}));
function watchImages(root=document){root.querySelectorAll('img').forEach(img=>{if(img.dataset.watched)return;img.dataset.watched='1';const hide=()=>{img.style.display='none';};img.addEventListener('error',hide);if(img.complete&&img.naturalWidth===0)hide();});}
watchImages();render();
