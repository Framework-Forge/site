import React, { useState } from 'react';
import { NotificationProvider } from './components/NotificationCenter';
import About from './views/About';
import ForgeLegacy from './views/ForgeLegacy';
import Scripts from './views/Scripts';
import Hub from './views/Hub';
import Docs from './views/Docs';
import { Index, ReadingRoom } from './components/ReadingRoom';
import { AutoTranslate, LanguageProvider, LANGUAGES, useI18n } from './i18n';
import './docs.css';
import { ForgeNav } from './components/ForgeNav';
import './forge-experience.css';
import './workspace.css';
import './library.css';

const ComponentShowcase = React.lazy(() => import('./views/ComponentShowcase'));
const XtPrisonDocs = React.lazy(() => import('./views/XtPrisonDocs'));
const PrElevatorDocs = React.lazy(() => import('./views/PrElevatorDocs'));
const RenewedBankingDocs = React.lazy(() => import('./views/RenewedBankingDocs'));
const PsDispatchDocs = React.lazy(() => import('./views/PsDispatchDocs'));
const ForgeCraftingDocs = React.lazy(() => import('./views/ForgeCraftingDocs'));
const ForgeGymDocs = React.lazy(() => import('./views/ForgeGymDocs'));
const ForgeGarageDocs = React.lazy(() => import('./views/ForgeGarageDocs'));
const ForgeDocumentDocs = React.lazy(() => import('./views/ForgeDocumentDocs'));
const Pr3dSoundDocs = React.lazy(() => import('./views/Pr3dSoundDocs'));
const PrCarKeysDocs = React.lazy(() => import('./views/PrCarKeysDocs'));
const PrMileageDocs = React.lazy(() => import('./views/PrMileageDocs'));
const ForgeFpsDocs = React.lazy(() => import('./views/ForgeFpsDocs'));
const PrBridgeDocs = React.lazy(() => import('./views/PrBridgeDocs'));
const ForgeNpwdDocs = React.lazy(() => import('./views/ForgeNpwdDocs'));
function ChevronIcon({ open }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`docs-chevron ${open ? 'open' : ''}`}>
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();
  const [open, setOpen] = useState(false);
  const rootRef = React.useRef(null);
  const activeLanguage = LANGUAGES.find((language) => language.code === locale) || LANGUAGES[0];

  React.useEffect(() => {
    if (!open) return undefined;

    const closeOnOutside = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('pointerdown', closeOnOutside);
    document.addEventListener('keydown', closeOnEscape);

    return () => {
      document.removeEventListener('pointerdown', closeOnOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  return (
    <div className={`docs-language-switcher ${open ? 'open' : ''}`} ref={rootRef}>
      <button
        type="button"
        className="docs-language-trigger"
        onClick={() => setOpen((value) => !value)}
        aria-label="Language selector"
        aria-haspopup="menu"
        aria-expanded={open}
        title={activeLanguage.name}
      >
        <span className="docs-language-trigger-flag" aria-hidden="true">{activeLanguage.flag}</span>
        <span className="docs-language-trigger-copy">
          <strong>{activeLanguage.label}</strong>
          <small>{activeLanguage.name}</small>
        </span>
        <ChevronIcon open={open} />
      </button>

      {open && (
        <div className="docs-language-dropdown" role="menu" aria-label="Language selector">
          {LANGUAGES.map((language) => (
            <button
              type="button"
              key={language.code}
              role="menuitemradio"
              aria-checked={locale === language.code}
              className={locale === language.code ? 'active' : ''}
              onClick={() => {
                setLocale(language.code);
                setOpen(false);
              }}
            >
              <span className="docs-language-option-flag" aria-hidden="true">{language.flag}</span>
              <span className="docs-language-option-copy">
                <strong>{language.name}</strong>
                <small>{language.label}</small>
              </span>
              {locale === language.code && <span className="docs-language-option-check" aria-hidden="true">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const guides = {
  'xt-prison': XtPrisonDocs, 'renewed-banking': RenewedBankingDocs, 'ps-dispatch': PsDispatchDocs,
  'pr-elevator': PrElevatorDocs, 'forge-crafting': ForgeCraftingDocs, 'forge-gym': ForgeGymDocs,
  'forge-garage': ForgeGarageDocs, 'forge-dk': ForgeDocumentDocs, 'pr-3dsound': Pr3dSoundDocs,
  'pr-carkeys': PrCarKeysDocs, 'pr-mileage': PrMileageDocs, 'forge-fps': ForgeFpsDocs,
  'forge-npwd': ForgeNpwdDocs,
};
const prefixes = {
  garage:'forge-garage', crafting:'forge-crafting', document:'forge-dk', gym:'forge-gym', fps:'forge-fps',
  carkeys:'pr-carkeys', sound:'pr-3dsound', mileage:'pr-mileage', elevator:'pr-elevator',
  banking:'renewed-banking', dispatch:'ps-dispatch', xt:'xt-prison', legacy:'legacy',
};
const getRoute=()=>window.location.hash.slice(1)||'inicio';

function resolve(route){
  if(['legacy/advanced','legacy/install'].includes(route))return 'hub';
  const base=route.split('/')[0];
  if(Object.hasOwn(guides,base)||['hub','legacy','uikit','scripts','pr-bridge'].includes(base))return base;
  const prefix=base.split('-')[0];
  return Object.hasOwn(prefixes,prefix)?prefixes[prefix]:'home';
}

function ForgeDocs() {
  const { t } = useI18n();
  const [hash,setRoute]=useState(getRoute);
  const isDocs=hash==='docs'||hash.startsWith('docs/');
  const prefix=isDocs?'docs/':'';
  const route=isDocs?hash.slice(5)||'legacy':hash;
  const go=target=>{window.location.hash=prefix+target};
  const section=resolve(route);
  const Guide=guides[section];
  const home=section==='home';
  React.useEffect(()=>{
    const sync=()=>setRoute(getRoute());
    window.addEventListener('hashchange',sync);
    return ()=>window.removeEventListener('hashchange',sync);
  },[]);
  React.useEffect(()=>{
    if(home) document.getElementById(route)?.scrollIntoView({block:'start'});
    document.title=(isDocs?'Docs · ':'')+(home?'':({'pr-bridge':'PR Bridge',hub:'Hub',legacy:'Forge Legacy',scripts:'Scripts',uikit:'UI Kit'}[section]||section)+' · ')+'Forge Project';
  },[route,section,home,isDocs]);
  const bridgeTopics = [
    ['bridge-overview', t('prBridgeTopicOverview')],
    ['bridge-install', t('prBridgeTopicInstall')],
    ['bridge-release', t('prBridgeTopicRelease')],
    ['bridge-ox-compat', t('prBridgeTopicOxCompat')],
    ['bridge-architecture', t('prBridgeTopicArchitecture')],
    ['bridge-adapters', t('prBridgeTopicAdapters')],
    ['bridge-framework', t('prBridgeTopicFramework')],
    ['bridge-inventory', t('prBridgeTopicInventory')],
    ['bridge-database', t('prBridgeTopicDatabase')],
    ['bridge-ui', t('prBridgeTopicUi')],
    ['bridge-target', t('prBridgeTopicTarget')],
    ['bridge-cache', t('prBridgeTopicCache')],
    ['bridge-callbacks', t('prBridgeTopicCallbacks')],
    ['bridge-security', t('prBridgeTopicSecurity')],
    ['bridge-dev', t('prBridgeTopicDev')],
    ['bridge-fivem', t('prBridgeTopicFiveM')],
    ['bridge-dui', t('prBridgeTopicDui')],
    ['bridge-expand', t('prBridgeTopicExpand')],
    ['bridge-api', t('prBridgeTopicApi')],
    ['bridge-source-audit', t('prBridgeTopicSourceAudit')],
  ];

  const [,detail]=route.split('/');
  const topic=bridgeTopics.find(([id])=>id===detail)?.[0]||'bridge-overview';
  const topicRoute=id=>'pr-bridge/'+id;
  const content = (
    <React.Suspense fallback={<p role="status" className="fg-loading">Forge Project…</p>}>
      <ReadingRoom key={section} route={route} section={section} inDocs={isDocs}>
        {section==='hub' && <Hub/>}
        {section==='legacy' && <ForgeLegacy onOpenPrElevator={()=>go('pr-elevator')} onOpenForgeCrafting={()=>go('forge-crafting')} onOpenForgeGym={()=>go('forge-gym')}/>}
        {section==='scripts' && <Scripts/>}
        {Guide && <>
          <div className="fx-path"><a href={'#'+prefix+'scripts'}>← Scripts</a> / {section}</div>
          <Guide prefix={prefix}/>
        </>}
        {section==='pr-bridge' && <div className="fx-reader">
          {!isDocs && <Index heading="PR Bridge" items={bridgeTopics.map(([id,label])=>[topicRoute(id),label])} current={topicRoute(topic)}/>}
          <PrBridgeDocs key={topic} topic={topic} onNavigateTopic={id=>go(topicRoute(id))}/>
        </div>}
        {section==='uikit' && <AutoTranslate><ComponentShowcase doc={detail} prefix={prefix}/></AutoTranslate>}
      </ReadingRoom>
    </React.Suspense>
  );
  return (
    <NotificationProvider>
      <div className={'showcase-layout docs-layout forge-landing '+(home?'':'fx-inside')}>
        <ForgeNav section={isDocs?'docs':section} language={<LanguageSwitcher/>}/>
        <main className="showcase-content docs-content" key={isDocs?'docs':section}>
          {home?<About onScripts={()=>go('scripts')} onOpenUIKit={()=>go('uikit')}
            onOpenPrBridge={()=>go('pr-bridge')} onOpenLegacy={()=>go('legacy')}/>:
            isDocs?<Docs route={route} section={section} bridgeTopics={bridgeTopics} scripts={Object.keys(guides)}>{content}</Docs>:content}
        </main>
      </div>
    </NotificationProvider>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <ForgeDocs />
    </LanguageProvider>
  );
}
