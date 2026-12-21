import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n';
import { useWords } from '../useWords';
import { groups } from '../data/uiGroups';

function normalize(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[_-]/g,' ');
}

export default function Docs({children, route, section, scripts, bridgeTopics}) {
  const { t }=useI18n();
  const w=useWords();
  const [query,setQuery]=useState('');
  const [open,setOpen]=useState(false);
  const panel=useRef(null);
  const title=w('Documentação','Documentation','Documentación','Documentation');
  const search=w('Buscar na documentação','Search docs','Buscar en la documentación','Rechercher dans la documentation');
  const start=w('Primeiros passos','Getting started','Primeros pasos','Premiers pas');
  const entries=[
    [start,[
      ['legacy','Forge Legacy'],
      ['hub',w('Instalação · Hub','Installation · Hub','Instalación · Hub','Installation · Hub')],
      ['legacy-framework','Framework'],
      ['legacy-resources',t('legacyScriptsLabel')],
      ['legacy-catalog',w('Exemplos de scripts','Script examples','Ejemplos de scripts','Exemples de scripts')],
      ['legacy-architecture',t('legacyArchitectureLabel')],
    ]],
    ['Scripts',[
      ['scripts',w('Catálogo','Catalog','Catálogo','Catalogue')],
      ...scripts.map(id=>[id,id.replace(/^pr-/,'pr_')])
    ]],
    ['PR Bridge',bridgeTopics.map(([id,label])=>['pr-bridge/'+id,label])],
    ...groups.map(group=>['UI Kit · '+group.title,group.items.map(([id,label])=>['uikit/'+id,label])]),
  ];
  const active=({'pr-bridge':'pr-bridge/bridge-overview',uikit:'uikit/avatar'})[route] ||
    (scripts.includes(section)?section:route);
  const filtered=entries.map(([label,links])=>[label,links.filter(([id,name])=>
    normalize([label,name,id].join(' ')).includes(normalize(query.trim()))) ]).filter(([,links])=>links.length);
  useEffect(()=>{
    const parent=panel.current;
    const item=parent.querySelector('[aria-current]');
    if(item && item.offsetTop>parent.clientHeight-50) parent.scrollTop=item.offsetTop-parent.clientHeight/2;
    else parent.scrollTop=0;
  },[active,open]);
  return <div className="library">
    <div className="library-mobile">
      <button aria-controls="docs-index" aria-expanded={open} onClick={()=>setOpen(!open)}>
        <span aria-hidden="true">{open?'×':'☰'}</span> {title}
      </button>
      <small>{section}</small>
    </div>
    <aside id="docs-index" ref={panel} className={'library-index'+(open?' is-open':'')}
      onKeyDown={event=>{if(event.key==='Escape'){setOpen(false);panel.current.previousElementSibling.querySelector('button').focus()}}}>
      <div className="library-search">
        <strong><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" width="23" height="23" aria-hidden="true"><path d="M12 6Q8 3 2 5V19Q8 17 12 20Q16 17 22 19V5Q16 3 12 6V20"/></svg>{title}</strong>
        <input type="search" placeholder={search} aria-label={search} value={query} onChange={e=>{setQuery(e.target.value);panel.current.scrollTop=0}}/>
      </div>
      <nav aria-label={title} onClick={e=>{
        const link=e.target.closest('a');
        if(!link)return;
        setOpen(false);
        setQuery('');
        if(link.hash===window.location.hash){
          const target=document.getElementById(route);
          if(target)target.scrollIntoView();
          else panel.current.closest('main').scrollTo({top:0});
        }
      }}>
        {filtered.map(([label,links])=><details key={label+Boolean(query)} open={!!query || label===start || label==='Scripts' || links.some(([id])=>id===active)}>
          <summary>{label}</summary>
          {links.map(([id,name])=><a key={id} href={'#docs/'+id} aria-current={active===id?'page':undefined}>{name}</a>)}
        </details>)}
        {!filtered.length&&<p role="status">{w('Nenhum resultado','No results','Sin resultados','Aucun résultat')}</p>}
      </nav>
    </aside>
    <div className="library-body">{children}</div>
  </div>;
}
