import { useI18n } from '../i18n';
import { npwdNavigation } from '../data/forgeNpwdNavigation';

import {useState} from 'react';
import ResourceArt from '../components/ResourceArt';
import {useWords} from '../useWords';
import {Arrow} from '../components/ForgeNav';

export default function Scripts(){
  const {t,locale}=useI18n();
  const w=useWords();
  const [query,setQuery]=useState('');
  const [group,setGroup]=useState(0);
  const tabs=[
    [w('Todos','All','Todos','Tous')],
    [w('Veículos','Vehicles','Vehículos','Véhicules'),'garage','keys','mileage'],
    [w('Cidade','City','Ciudad','Ville'),'phone','elevator','document'],
    ['Gameplay','gym','crafting'],
    [w('Sistema','System','Sistema','Système'),'fps','sound'],
  ];
  const entries = [
    {
      name: 'forge-npwd', type: 'phone', description: npwdNavigation[locale],
      tags: ['Phone', 'PR Bridge', 'PIN', 'Widgets', 'Forge Store'],
    },
    {
      name: 'pr_elevator',
      type: 'elevator',
      description: t('legacyPrElevatorDesc'),
      tags: ['Elevator', 'PR Bridge', 'DUI', 'Access Control'],
    },
    {
      name: 'forge-crafting',
      type: 'crafting',
      description: t('legacyForgeCraftingDesc'),
      tags: ['Crafting', 'PR Bridge', 'DUI 3D', 'Weapon Upgrades'],
    },
    {
      name: 'forge-gym',
      type: 'gym',
      description: t('legacyForgeGymDesc'),
      tags: ['Gym', 'PR Bridge', 'Gizmo', 'Skills'],
    },
    {
      name: 'forge-garage',
      type: 'garage',
      description: t('legacyForgeGarageDesc'),
      tags: ['Garage', 'PR Bridge', 'IPL', 'Parking', 'Keys', 'Persistence'],
    },
    {
      name: 'forge-dk',
      type: 'document',
      description: t('legacyForgeDocumentDesc'),
      tags: ['Identity', 'Documents', 'PR Bridge', 'NUI', 'Forgery', 'Verification'],
    },
    {
      name: 'pr_3dsound',
      type: 'sound',
      description: t('legacyPr3dSoundDesc'),
      tags: ['3D Audio', 'HRTF', 'Streaming', 'Entities', 'Occlusion', 'Native Audio'],
    },
    {
      name: 'pr_carkeys',
      type: 'keys',
      description: t('legacyPrCarKeysDesc'),
      tags: ['Vehicle Keys', 'PR Bridge', 'Hotwire', 'Carjack', 'Key Bags', 'Security'],
    },
    {
      name: 'forge-fps',
      type: 'fps',
      description: t('legacyForgeFpsDesc'),
      tags: ['Performance', 'FPS', 'Benchmark', 'Admin Policy', 'Svelte'],
    },
    {
      name: 'pr_mileage',
      type: 'mileage',
      description: t('legacyPrMileageDesc'),
      tags: ['Odometer', 'Wear', 'Vehicle Parts', 'State Bags', 'OBD', 'Simulation'],
    },
  ];

  const normalize=str=>str.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('_','-');
  const results=entries.filter(item=>(!group || tabs[group].includes(item.type)) &&
    normalize([item.name,item.description,...item.tags].join(' ')).includes(normalize(query.trim())));
  const search=w('Buscar scripts ou recursos','Search scripts or features','Buscar scripts o recursos','Rechercher un script');
  return <>
    <header className="fx-title fx-catalog-head">
      <div><small>FiveM / {t('projects')}</small>
        <h1>Forge <em>Scripts</em></h1>
        <p>{t('scriptsLead')}</p>
      </div>
      <label className="fx-search"><svg viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" fill="none" strokeWidth="2"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg>
        <input type="search" value={query} onChange={e=>setQuery(e.target.value)} aria-label={search} placeholder={search}/>
      </label>
    </header>
    <div className="fx-tabs">{tabs.map(([label],i)=><button key={i} aria-pressed={group===i} onClick={()=>setGroup(i)}>{label}</button>)}
      <small role="status">{results.length} / {entries.length}</small>
    </div>
    <div className="fx-catalog">
      {results.map(({name,type,description,tags})=><a className="fx-item" href={'#'+name.replace('_','-')} key={name}>
        <ResourceArt type={type}/>
        <div className="fx-item-copy"><h2>{name} <Arrow/></h2>
          <p>{description}</p>
          <div className="fx-tags">{tags.map(tag=><span key={tag}>{tag}</span>)}</div>
        </div>
      </a>)}
    </div>
    {!results.length&&<button className="docs-secondary-button" onClick={()=>{setQuery('');setGroup(0)}}>{w('Limpar filtros','Clear filters','Quitar filtros','Effacer les filtres')}</button>}
  </>;
}
