/* global document, window, AbortController */
export function mountHomepage({ newsURL }) {
 const root=document.querySelector('.dosi-home');if(!root)return()=>{};
 const abort=new AbortController();let disposed=false;
 const on=(target,type,handler)=>target?.addEventListener(type,handler,{signal:abort.signal});
 const find=selector=>root.querySelector(selector);
 document.body.classList.add('dosi-home-active');
 const menu=find('.menu-button'),nav=find('.navlinks');
 const closeMenu=()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open');menu.textContent='메뉴'};
 on(menu,'click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);menu.textContent=open?'닫기':'메뉴'});
 nav.querySelectorAll('a').forEach(a=>on(a,'click',closeMenu));
 async function loadNews(){try{const r=await fetch(newsURL,{cache:'no-store',signal:abort.signal});if(!r.ok)return;const d=await r.json();if(disposed||!Array.isArray(d.data))return;const fragment=document.createDocumentFragment();d.data.slice(0,3).forEach(p=>{let u;try{u=new URL(p.url);if(u.protocol!=='https:'||u.username||u.password)return}catch{return}const a=document.createElement('a');a.className='notice';a.href=u.href;const title=document.createElement('span');title.textContent=p.title;const date=document.createElement('time');date.dateTime=p.postDate;date.textContent=p.postDate.replaceAll('-','.');a.append(title,date);fragment.append(a)});if(!d.data.length){const p=document.createElement('p');p.textContent='등록된 공지사항이 없습니다.';fragment.append(p)}find('#notice-list').replaceChildren(fragment)}catch{/* Keep the published fallback visible. */}}
 loadNews();on(document,'visibilitychange',()=>{if(!document.hidden)loadNews()});
 const timer=setInterval(()=>{if(!document.hidden)loadNews()},60000);
 return()=>{disposed=true;abort.abort();clearInterval(timer);document.body.classList.remove('dosi-home-active')};
}
