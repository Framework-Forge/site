import { useEffect, useRef, useState } from 'react';
import Highlights from '../components/Highlights';
import ForgeCommunity from '../components/ForgeCommunity';
import { Arrow, DiscordIcon } from '../components/ForgeNav';
import ForgeFlame3D from '../components/ForgeFlame3D';
import { useI18n } from '../i18n';

const FORGE_COLLABORATORS = [
  { login: 'lTuks', url: 'https://github.com/lTuks' },
  { login: 'Spacer-Dev-master', url: 'https://github.com/Spacer-Dev-master' },
  { login: 'Pierremoraes-ofc', url: 'https://github.com/Pierremoraes-ofc' },
  { login: 'BHAMMER01', url: 'https://github.com/BHAMMER01' },
  { login: 'ThgSousa', url: 'https://github.com/ThgSousa' },
];

const intro = {
  'pt-BR': ['Framework, scripts e interfaces de código aberto para criar e personalizar seu servidor FiveM.', 'Conhecer a Forge', 'Ver Discord', 'Pausar animações', 'Ativar animações'],
  en: ['Open-source framework, scripts and interfaces to build and customize your FiveM server.', 'Explore Forge', 'View Discord', 'Pause animations', 'Enable animations'],
  es: ['Framework, scripts e interfaces de código abierto para crear y personalizar tu servidor FiveM.', 'Explorar Forge', 'Ver Discord', 'Pausar animaciones', 'Activar animaciones'],
  fr: ['Framework, scripts et interfaces open source pour créer et personnaliser votre serveur FiveM.', 'Découvrir Forge', 'Voir Discord', 'Suspendre les animations', 'Activer les animations'],
};
export default function About({ onOpenUIKit, onOpenPrBridge, onOpenLegacy, onScripts }) {
  const { t, locale } = useI18n();
  const [lead,explore,discord,pause,play] = intro[locale];
  const [platform,setPlatform]=useState(0);
  const platforms=['legacy','enhanced','sixm'];
  const chosen=platforms[platform];
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const root=useRef(null);
  useEffect(() => {
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const change=()=>setPaused(motion.matches);
    motion.addEventListener('change',change);
    return ()=>motion.removeEventListener('change',change);
  },[]);
  useEffect(()=>{
    const host=root.current, main=host.closest('main');
    if (paused || !('IntersectionObserver' in window)) return;
    const effects=new Set();
    const enter=new IntersectionObserver(items=>{
      items.forEach(({isIntersecting,target})=>{
        if(!isIntersecting)return;
        enter.unobserve(target);
        if(!target.animate || target.contains(document.activeElement))return;
        const delay=target.matches('article,.docs-contributor-card') ?
          Array.from(target.parentElement.children).indexOf(target)%3*70 : 0;
        const fx=target.animate([{opacity:0,transform:'translateY(28px)'},{opacity:1,transform:'none'}],
          {duration:670,delay,easing:'cubic-bezier(.18,.75,.2,1)',fill:'backwards'});
        effects.add(fx);
        fx.onfinish=()=>effects.delete(fx);
      });
    },{root:main});
    host.querySelectorAll('.docs-section-heading,.docs-prose,article,.fg-chat,.fg-invite,.docs-home-announcement--featured,.docs-callout,.docs-contributor-card').forEach(el=>enter.observe(el));
    const move=()=>host.style.setProperty('--rise',Math.min(main.scrollTop*.14,85)+'px');
    move();
    main.addEventListener('scroll',move,{passive:true});
    return ()=>{main.removeEventListener('scroll',move);enter.disconnect();effects.forEach(fx=>fx.cancel());host.style.removeProperty('--rise')};
  },[paused]);

  return (
    <div id="inicio" className={`docs-home ${paused?'fg-paused':''}`} ref={root}>
      <section className="docs-hero docs-hero--forge">
        <div className="docs-hero-copy">
          <div className="docs-eyebrow">
            <span className="docs-eyebrow-dot" />
            {t('heroEyebrow')}
          </div>

          <h1>
            {t('heroTitleA')} <span>{t('heroTitleB')}</span>
          </h1>

          <p className="docs-hero-lead">{lead}</p>

          <div className="docs-hero-actions">
            <button type="button" className="docs-primary-button" onClick={onOpenLegacy}>
              {explore} <Arrow/>
            </button>
            <a className="docs-secondary-button" href="#discord"><DiscordIcon/>{discord}</a>
          </div>

        </div>

        <div className="docs-hero-visual">
          <div className="fg-embers" aria-hidden="true">{Array.from({length:40},(_,i)=><i key={i} style={{left:(i*53%101)+'%',top:(i*23%97)+'%',animationDelay:-(i%13)*.61+'s',animationDuration:5+i%5+'s'}}/>)}</div>
          <div className="fg-orbits" aria-hidden="true"><i/><i/><i/></div>
          <ForgeFlame3D paused={paused} />
          <button className="fg-motion" aria-label={paused?play:pause} title={paused?play:pause} onClick={()=>setPaused(!paused)}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d={paused?'M6 4v16l14-8Z':'M6 5h4v14H6zM14 5h4v14h-4z'}/></svg>
          </button>
        </div>
      </section>

      <Highlights />
      <ForgeCommunity onScripts={onScripts} onKit={onOpenUIKit} onLegacy={onOpenLegacy} />
      <section className="docs-home-announcement docs-home-announcement--featured" aria-label="PR Bridge">
        <div className="docs-home-announcement-glow" aria-hidden="true" />
        <div className="docs-home-announcement-copy">
          <div className="docs-home-announcement-eyebrow">
            <span>PR BRIDGE</span>
            {t('bridgeAnnouncementEyebrow')}
          </div>

          <h2>{t('bridgeAnnouncementTitle')}</h2>
          <p>{t('bridgeAnnouncementDesc')}</p>

          <div className="docs-home-announcement-tags">
            <span>Framework agnostic</span>
            <span>Interact</span>
            <span>Target</span>
            <span>UI</span>
            <span>Callbacks</span>
            <span>Developer tools</span>
          </div>
        </div>

        <div className="docs-home-announcement-action">
          <div className="docs-home-announcement-mark" aria-hidden="true">
            <strong>PR</strong>
            <span>BRIDGE</span>
          </div>

          <button type="button" className="docs-primary-button" onClick={onOpenPrBridge}>
            {t('bridgeAnnouncementButton')}
          </button>
        </div>
      </section>

      <section className="docs-section fx-about">
        <div className="docs-section-heading">
          <span>01</span>
          <div>
            <p>{t('whoLabel')}</p>
            <h2>{t('whoTitle')}</h2>
          </div>
        </div>
        <div className="docs-prose">
          <p>{t('whoP1')}</p>
          <p>{t('whoP2')}</p>
        </div>
      </section>

      <section className="docs-section">
        <div className="docs-section-heading">
          <span>02</span>
          <div>
            <p>{t('visionLabel')}</p>
            <h2>{t('visionTitle')}</h2>
          </div>
        </div>

        <div className="fx-generations">
          <div className="fx-timeline">
            {platforms.map((id,i)=><button key={id} type="button" aria-pressed={platform===i} onClick={()=>setPlatform(i)}>
              <span>0{i+1}</span>{t(id+'Title')}<Arrow/>
            </button>)}
          </div>
          <div className="fx-era" aria-live="polite">
            <div key={chosen}>
              <small>{platform===0?t('legacyPlatformEyebrow'):t('comingSoon')}</small>
              <h3>{t(chosen+'Title')}</h3>
              <p>{t(chosen+'Desc')}</p>
              {platform===0&&<button type="button" className="docs-primary-button" onClick={onOpenLegacy}>{t('legacyPlatformButton')} <Arrow/></button>}
            </div>
          </div>
        </div>
      </section>

      <section className="docs-section fx-principles">
        <div className="docs-section-heading">
          <span>03</span>
          <div>
            <p>{t('objectiveLabel')}</p>
            <h2>{t('objectiveTitle')}</h2>
          </div>
        </div>

        <div className="fx-values">
          {['clarity','performance','modularity','extensibility','compatibility','community'].map((key,i)=>
            <details key={key} name="principles" open={i===0}>
              <summary><span>0{i+1}</span>{t(key)}</summary>
              <p>{t(key+'D')}</p>
            </details>)}
        </div>
      </section>

      <section className="docs-callout">
        <div className="docs-callout-mark" aria-hidden="true">
          <span className="docs-callout-flame">◆</span>
        </div>
        <div>
          <span>{t('nextLabel')}</span>
          <h2>{t('nextTitle')}</h2>
          <p>{t('nextDesc')}</p>
        </div>
      </section>

      <section className="docs-section docs-contributors-section">
        <div className="docs-section-heading">
          <span>04</span>
          <div>
            <p>{t('contributorsLabel')}</p>
            <h2>{t('contributorsTitle')}</h2>
          </div>
        </div>

        <p className="docs-contributors-lead">{t('contributorsDesc')}</p>

        <div className="docs-contributors-grid">
          {FORGE_COLLABORATORS.map((collaborator) => (
            <a
              key={collaborator.login}
              className="docs-contributor-card"
              href={collaborator.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${t('contributorsProfile')}: ${collaborator.login}`}
            >
              <div className="docs-contributor-avatar-wrap">
                <img
                  className="docs-contributor-avatar"
                  src={`https://github.com/${collaborator.login}.png?size=160`}
                  alt={`${collaborator.login} GitHub avatar`}
                  loading="lazy"
                />

              </div>

              <div className="docs-contributor-copy">
                <span>{t('contributorsRole')}</span>
                <strong>{collaborator.login}</strong>
                <small>@{collaborator.login}</small>
              </div>

              <span className="docs-contributor-link">{t('contributorsProfile')} ↗</span>
            </a>
          ))}
        </div>
      </section>

      <p className="docs-legal-note">{t('legal')}</p>
    </div>
  );
}
