const progress=document.getElementById('progress');
const nav=document.getElementById('nav'),menuBtn=document.getElementById('menuBtn');
window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%';});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
menuBtn?.addEventListener('click',()=>nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();
const glow=document.getElementById('cursorGlow');
window.addEventListener('pointermove',e=>{if(glow){glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'}});
const commands=['const mindset = "build with intention";','const platform = "Salesforce";','const goal = "make complexity feel simple";'];
const commandEl=document.getElementById('typedCommand');let line=0,char=0,back=false;
function type(){if(!commandEl)return;const word=commands[line];if(!back){commandEl.textContent=word.slice(0,char++);if(char>word.length){back=true;setTimeout(type,1500);return}}else{commandEl.textContent=word.slice(0,char--);if(char<0){back=false;line=(line+1)%commands.length;char=0}}setTimeout(type,back?28:55)}
setTimeout(type,900);
