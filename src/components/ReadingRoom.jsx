import {useEffect, useRef, useState} from 'react';
import {useWords} from '../useWords';

export function Index({items,current,heading}) {
  const w=useWords();
  const [query,setQuery]=useState('');
  const label=w('Buscar','Search','Buscar','Rechercher');
  return <div className="fx-index">
    <strong>{heading}</strong>
    <input type="search" aria-label={label} placeholder={label+'…'} value={query} onChange={e=>setQuery(e.target.value)}/>
    <nav aria-label={heading}>
      {items.map(([href,name],i)=>name.toLowerCase().includes(query.trim().toLowerCase()) &&
        <a key={href} href={'#'+href} aria-current={current===href?'page':undefined}>
          <small>{String(i+1).padStart(2,'0')}</small>{name}
        </a>)}
      <p role="status">{w('Nenhum resultado','No matches','Sin resultados','Aucun résultat')}</p>
    </nav>
  </div>
}

export function ReadingRoom({children,route,section,inDocs}){
  const ref=useRef(null);
  const w=useWords();
  const contentKey=['uikit','pr-bridge','forge-npwd'].includes(section) ? route : section;
  const [up,setUp]=useState(false);
  useEffect(()=>{
    const root=ref.current.closest('main');
    const nav=ref.current.querySelector('.xt-toc,.elevator-toc');
    const chapters=[...nav?.querySelectorAll('a')||[]].map(a=>[a,document.getElementById(a.hash.slice(1))]).filter(([,el])=>el);
    let active;
    function update(){
      setUp(root.scrollTop>600);
      const here=chapters.filter(([,el])=>el.getBoundingClientRect().top<innerHeight*.36).at(-1)?.[0];
      if(here!==active){
        active?.removeAttribute('aria-current');
        here?.setAttribute('aria-current','location');
        active=here;
        if(here && nav.clientWidth<nav.scrollWidth)nav.scrollLeft=here.offsetLeft-16;
        if(here && nav.clientHeight<nav.scrollHeight)nav.scrollTop=here.offsetTop-nav.clientHeight*.45;
      }
    }
    update();
    root.addEventListener('scroll',update,{passive:true});
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
      if(!isIntersecting)return;
      observer.unobserve(target);
      if(!reduce.matches && !target.contains(document.activeElement))
        target.animate([{opacity:.35,translate:'0 20px'},{opacity:1,translate:'0 0'}],{duration:480,easing:'cubic-bezier(.2,.7,.2,1)'});
    }),{root});
    ref.current.querySelectorAll('.fx-item,.docs-section-heading,.edition,.edition-tour,.elevator-section-head,.npwd-section,.bridge-card,.fx-story,.legacy-feature-card,.crafting-card').forEach(el=>observer.observe(el));
    return ()=>{observer.disconnect();root.removeEventListener('scroll',update)};
  },[contentKey]);
  useEffect(()=>{
    const id=({'legacy/advanced':'legacy-advanced','legacy/install':'legacy-install'})[route] || route;
    const target=document.getElementById(id);
    if(target)target.scrollIntoView({block:'start',behavior:'instant'});
    else ref.current.closest('main').scrollTo({top:0,behavior:'instant'});
  },[route]);
  function follow(event) {
    if(!inDocs || event.defaultPrevented || event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
    const link=event.target.closest('a[href^="#"]');
    if(!link || link.closest('footer.fx-foot') || link.hash.startsWith('#docs/') || !link.hash)return;
    event.preventDefault();
    const target=link.hash.slice(1);
    if(target===route)document.getElementById(target)?.scrollIntoView();
    else window.location.hash='docs/'+target;
  }
  return <div onClick={follow} ref={ref} className={'fx-work fx-'+section}>
    {children}
    <footer className="fx-foot"><a href="#inicio">Forge Project</a><a href="#docs">Docs</a><a href="#hub">Hub</a><a href="#scripts">Scripts</a><a href="#discord">Discord</a><a href="https://github.com/Framework-Forge" rel="noreferrer" target="_blank">GitHub ↗</a></footer>
    <button type="button" className="fx-up" hidden={!up} aria-label={w('Voltar ao topo','Back to top','Volver arriba','Haut de page')} onClick={()=>ref.current.closest('main').scrollTo({top:0})}>↑</button>
  </div>
}
