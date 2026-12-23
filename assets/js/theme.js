(()=>{const h=document.documentElement,b=document.querySelector('.theme'),m=matchMedia('(prefers-color-scheme:dark)');
const now=()=>h.dataset.theme||(m.matches?'dark':'light'),label=()=>{b.textContent=now()==='dark'?'Light':'Dark';b.setAttribute('aria-label','Use '+b.textContent.toLowerCase()+' colours')};
b.hidden=false;label();m.addEventListener('change',label);b.onclick=()=>{const t=now()==='dark'?'light':'dark';h.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}label()}})();
