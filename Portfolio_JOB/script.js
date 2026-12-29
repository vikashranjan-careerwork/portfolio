const menu=document.querySelector('#menu'),links=document.querySelector('#links');menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false');}));const theme=document.querySelector('#theme');theme.addEventListener('click',()=>{const dark=document.body.classList.toggle('dark');theme.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');});document.querySelectorAll('[data-width]').forEach(b=>b.addEventListener('click',()=>{document.querySelector('#email').style.maxWidth=b.dataset.width+'px';document.querySelectorAll('[data-width]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));}));document.querySelector('#print').addEventListener('click',()=>window.print());

// Keep the embedded cards as a fallback for local file previews.
if (location.protocol === 'https:' || location.protocol === 'http:') {
  fetch('certifications.json').then(r=>{if(!r.ok)throw Error('Credential data unavailable');return r.json()}).then(items=>{
    if(!Array.isArray(items)||!items.length) return;
    const fragment=document.createDocumentFragment();
    for(const c of items){
      if(!['title','platform','date','category','url'].every(k=>typeof c[k]==='string'))continue;
      const url=new URL(c.url);if(url.protocol!=='https:')continue;
      const article=document.createElement('article');article.className='credential-card';
      const add=(tag,cls,value)=>{const el=document.createElement(tag);el.className=cls;el.textContent=value;article.append(el);return el};
      add('span','credential-icon','✓').setAttribute('aria-hidden','true');add('p','tag',c.category);add('h3','',c.title);add('p','muted',c.platform+' · '+c.date);
      const a=add('a','','View credential ↗');a.href=url.href;a.target='_blank';a.rel='noopener noreferrer';fragment.append(article);
    }
    if(fragment.childNodes.length)document.querySelector('#credential-grid').replaceChildren(fragment);
  }).catch(()=>{});
}
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('reveal-pending');entry.target.classList.add('reveal-ready');observer.unobserve(entry.target)}}),{threshold:0.05});
  document.querySelectorAll('main > section:not(.hero):not(.metrics)').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('reveal-pending');observer.observe(el)}});
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){links.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus()}});
