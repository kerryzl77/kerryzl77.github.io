// Contents list, built from the headings
(() => {
const toc=document.querySelector('.toc'),top=toc&&toc.querySelector('ol'),heads=[...document.querySelectorAll('.prose h2,.prose h3')].filter(h=>!h.closest('details'));
if(toc&&heads.length<3)toc.remove();
else if(toc){let sub=null,li=null;
  heads.forEach((h,i)=>{if(!h.id)h.id='section-'+(i+1);
    const a=document.createElement('a'),x=document.createElement('li');a.href='#'+h.id;a.textContent=h.textContent;x.append(a);
    if(h.tagName==='H2'||!li){top.append(x);li=x;sub=null}
    else{if(!sub){sub=document.createElement('ol');li.append(sub)}sub.append(x)}})}
// Code blocks written in Markdown get the same bar and Copy button as the others
const names={python:'Python',bash:'Shell',json:'JSON',javascript:'JavaScript'};
document.querySelectorAll('.prose div[class*="language-"]').forEach(d=>{
  const lang=(d.className.match(/language-(\w+)/)||[])[1],name=names[lang];d.classList.add('code');
  const p=d.querySelector('pre');p.tabIndex=0;p.setAttribute('role','region');p.setAttribute('aria-label',name?name+' code':'Text diagram');
  if(name)d.insertAdjacentHTML('afterbegin','<div class="bar"><span>'+name+'</span><button type="button" class="copy">Copy</button></div>')});
})();
(()=>{
// A link into a folded section opens it
const reveal=()=>{const t=location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1))),f=t&&t.closest('details.more:not([open])');if(f){f.open=true;t.scrollIntoView()}};
addEventListener('hashchange',reveal);reveal();
// Copy buttons. The hidden status line tells screen readers the result
const say=document.createElement('p');say.className='sr';say.setAttribute('role','status');document.body.append(say);
document.querySelectorAll('.copy').forEach(b=>b.onclick=async()=>{
  const t=b.closest('.code').querySelector('code').textContent;let ok=true;
  try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;opacity:0';document.body.append(a);a.select();ok=document.execCommand('copy');a.remove();b.focus()}
  b.textContent=ok?'Copied':'Not copied';say.textContent='';setTimeout(()=>say.textContent=b.textContent,50);clearTimeout(b.t);b.t=setTimeout(()=>b.textContent='Copy',1500)});
// Contents list: open in the margin on wide screens, folded above the text on narrow ones
const d=document.querySelector('.toc details'),wide=matchMedia('(min-width:1280px)');
if(!d)return;
const head=d.querySelector('summary'),fit=()=>{d.open=wide.matches;head.tabIndex=wide.matches?-1:0};
head.addEventListener('click',e=>{if(wide.matches)e.preventDefault()});
wide.addEventListener('change',fit);fit();
d.addEventListener('click',e=>{if(e.target.closest('a')&&!wide.matches)d.open=false});
// Mark the section being read
const links=[...d.querySelectorAll('a')],heads=links.map(a=>document.getElementById(decodeURIComponent(a.hash.slice(1))));
let now=-1,busy=0;
function mark(){busy=0;let k=-1;const end=innerHeight+scrollY>=document.documentElement.scrollHeight-4;
  heads.forEach((h,i)=>{if(h&&h.getBoundingClientRect().top<24)k=i});if(end)k=heads.length-1;
  if(k===now)return;now=k;links.forEach((a,i)=>{a.toggleAttribute('aria-current',false);if(i===k)a.setAttribute('aria-current','location')});
  d.querySelectorAll('.on').forEach(x=>x.classList.remove('on'));
  if(k>=0){links[k].closest('.toc details>ol>li').classList.add('on');
    if(wide.matches){const n=d.parentElement,r=links[k].getBoundingClientRect(),q=n.getBoundingClientRect();if(r.top<q.top||r.bottom>q.bottom)n.scrollTop+=r.top-q.top-q.height/2}}}
addEventListener('scroll',()=>{if(!busy)busy=requestAnimationFrame(mark)},{passive:true});mark();
// Printing opens anything folded
const shut=[];addEventListener('beforeprint',()=>document.querySelectorAll('details.more:not([open])').forEach(x=>{x.open=true;shut.push(x)}));
addEventListener('afterprint',()=>{while(shut.length)shut.pop().open=false});
})();
