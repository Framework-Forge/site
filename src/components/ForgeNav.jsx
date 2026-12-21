import ScreenShareLink from './ScreenShareLink';
import { useEffect, useRef, useState } from 'react';
import logo from '../assets/forge_legacy_logo.png';
import { useI18n } from '../i18n';

export function DiscordIcon({className}) {
  return <svg className={className} width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" d="M5 4.8 9 3.6l.6 1.3a16 16 0 0 1 4.8 0l.6-1.3 4 1.2c2.2 3.3 3.5 7.2 3.5 12.1a16 16 0 0 1-5.7 3L15.5 18a9 9 0 0 0 2.5-1.2l-.6-.5a13.8 13.8 0 0 1-10.8 0l-.6.5A9 9 0 0 0 8.5 18l-1.3 1.9a16 16 0 0 1-5.7-3C1.5 12 2.8 8.1 5 4.8Zm1.4 7.5a2 2.3 0 1 0 4 0 2 2.3 0 1 0-4 0Zm7.2 0a2 2.3 0 1 0 4 0 2 2.3 0 1 0-4 0Z" />
  </svg>;
}

export function Arrow({out=false}) {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={out?'M5 19 19 5M5 5h14v14':'M4 12h16m-7-7 7 7-7 7'} /></svg>;
}

export function ForgeNav({ section, language }) {
  const {locale}=useI18n();
  const bar=useRef(null);
  const toggle=useRef(null);
  const [open,setOpen]=useState(false);
  const [community,setCommunity]=useState(false);
  const home={'pt-BR':'Início',en:'Home',fr:'Accueil',es:'Inicio'}[locale];
  const links=[['inicio',home],['legacy','Forge Legacy'],['hub','Hub'],['scripts','Scripts'],['pr-bridge','PR Bridge'],['uikit','UI Kit'],['docs','Docs']];
  const active=section==='home' ? (community?'discord':'inicio') : links.some(([id])=>id===section)?section:'scripts';
  useEffect(()=>{
    const main=document.querySelector('.docs-content');
    function update(){
      bar.current?.style.setProperty('--progress', main.scrollTop/Math.max(1,main.scrollHeight-main.clientHeight));
      const rect=document.getElementById('discord')?.getBoundingClientRect();
      setCommunity(Boolean(rect && rect.top<innerHeight*.55 && rect.bottom>innerHeight*.45));
    }
    update();
    main.addEventListener('scroll',update,{passive:true});
    window.addEventListener('resize',update);
    return ()=>{main.removeEventListener('scroll',update);window.removeEventListener('resize',update)};
  },[section]);
  useEffect(()=>{
    if(!open)return;
    function close(event){
      if(event.key==='Escape'){setOpen(false);toggle.current?.focus()}
      else if(!bar.current.contains(event.target))setOpen(false);
    }
    document.addEventListener('keydown',close);
    document.addEventListener('pointerdown',close);
    document.addEventListener('focusin',close);
    return ()=>{ for(const type of ['keydown','pointerdown','focusin'])document.removeEventListener(type,close) };
  },[open]);
  const repeat=e=>{
    const link=e.target.closest('a');
    if(!link)return;
    setOpen(false);
    if(link.hash && link.hash===location.hash){
      const target=document.getElementById(link.hash.slice(1));
      if(target)target.scrollIntoView();
      else document.querySelector('main')?.scrollTo({top:0});
    }
  };
  return <header className="fg-bar" ref={bar}>
    <div className="fg-row" onClick={repeat}>
      <button ref={toggle} className="fx-menu" aria-label="Menu" aria-expanded={open} aria-controls="fx-links" onClick={()=>setOpen(!open)}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={open?'M5 5l14 14M19 5 5 19':'M2 6h20M2 12h16M2 18h20'}/></svg>
      </button>
      <a className="fg-wordmark" href="#inicio"><img src={logo} alt=""/>Forge <span>Project</span></a>
      <nav id="fx-links" className={open?'fx-open':''}>
        {links.map(([id,label])=><a key={id} href={'#'+id} aria-current={active===id?'location':undefined}>{label}</a>)}
        <ScreenShareLink top digital/>
      </nav>
      {language}
      <a className="fg-discord-link" href="#discord" aria-current={community?'location':undefined} aria-label="Discord"><DiscordIcon/><span>Discord</span></a>
    </div>
  </header>;
}
