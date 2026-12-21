import { useState } from 'react';
import { useI18n } from '../i18n';

function LegacyStack() {
  const { t } = useI18n();
  const [active, choose] = useState(1);
  const layers = [['Forge UI Kit','legacyStackUi','#uikit'],['Forge Resources','legacyStackResources','#scripts'],['Forge Core','legacyStackCore','#legacy-framework']];
  return <div className="fx-stack">
    <div className="fx-deck">
      {layers.map(([name], i)=><button key={name} aria-pressed={active===i} onClick={()=>choose(i)}>
        <svg viewBox="0 0 380 140" aria-hidden="true">
          <path d="M10 65L190 6 370 65V76L190 137 10 76Z" fill="#19191e" stroke="currentColor"/>
          <path d="M10 65L190 6 370 65 190 125Z" fill="currentColor" fillOpacity=".17" stroke="currentColor"/>
          <path d="M42 65L190 17 338 65 190 114Z" fill="none" stroke="currentColor" strokeDasharray="3 5"/>
          <path d="M190 125V136M50 85l30 10m5 2 6 2" stroke="currentColor" strokeWidth="3"/>
        </svg>
        <span>{name}</span>
      </button>)}
    </div>
    <div className="fx-caption" aria-live="polite" key={active}>
      <a href={layers[active][2]}>{layers[active][0]} ↗</a>
      <p>{t(layers[active][1])}</p>
    </div>
  </div>;
}

function FeatureIcon({ type }) {
  const paths = {
    core: 'M12 3 4.5 7.2v9.6L12 21l7.5-4.2V7.2L12 3Zm0 0v18M4.5 7.2 12 12l7.5-4.8',
    scripts: 'M8 8 4 12l4 4M16 8l4 4-4 4M14 5l-4 14',
    tools: 'M14.7 6.3a4 4 0 0 0-5 5L4 17l3 3 5.7-5.7a4 4 0 0 0 5-5l-2.2 2.2-3-3 2.2-2.2Z',
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d={paths[type]} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ForgeLegacy({ onOpenPrElevator, onOpenForgeCrafting, onOpenForgeGym }) {
  const { t, locale } = useI18n();
  return (
    <div className="legacy-page">
      <section className="legacy-hero">
        <div className="legacy-hero-copy">
          <div className="docs-eyebrow">
            <span className="docs-eyebrow-dot" />
            {t('legacyProjectEyebrow')}
          </div>

          <h1>Forge <span>Legacy</span></h1>
          <p className="legacy-hero-lead">{t('legacyProjectLead')}</p>

          <div className="legacy-hero-actions">
            <a className="docs-primary-button" href="#hub">
              {{'pt-BR':'Abrir Hub',en:'Open Hub',es:'Abrir Hub',fr:'Ouvrir Hub'}[locale]} →
            </a>
            <a
              className="docs-secondary-button"
              href="https://github.com/Framework-Forge"
              target="_blank"
              rel="noreferrer"
            >
              {t('legacyProjectGithub')}
            </a>
            <a className="docs-secondary-button" href="#legacy-framework">
              {t('legacyProjectExplore')}
            </a>
          </div>

          <div className="legacy-meta">
            <span>GTA V Legacy</span>
            <span>FiveM</span>
            <span>Open Source</span>
          </div>
        </div>

        <LegacyStack />
      </section>
      <section className="docs-section" id="legacy-framework">
        <div className="docs-section-heading">
          <span>01</span>
          <div>
            <p>{t('legacyFrameworkLabel')}</p>
            <h2>{t('legacyFrameworkTitle')}</h2>
          </div>
        </div>

        <div className="docs-prose">
          <p>{t('legacyFrameworkP1')}</p>
          <p>{t('legacyFrameworkP2')}</p>
        </div>

        <div className="legacy-feature-grid">
          <article className="legacy-feature-card">
            <div className="legacy-feature-icon"><FeatureIcon type="core" /></div>
            <span>CORE</span>
            <h3>{t('legacyCoreTitle')}</h3>
            <p>{t('legacyCoreDesc')}</p>
          </article>

          <article className="legacy-feature-card">
            <div className="legacy-feature-icon"><FeatureIcon type="scripts" /></div>
            <span>RESOURCES</span>
            <h3>{t('legacyScriptsTitle')}</h3>
            <p>{t('legacyScriptsDesc')}</p>
          </article>

          <article className="legacy-feature-card">
            <div className="legacy-feature-icon"><FeatureIcon type="tools" /></div>
            <span>DX</span>
            <h3>{t('legacyToolsTitle')}</h3>
            <p>{t('legacyToolsDesc')}</p>
          </article>
        </div>
      </section>

      <section className="docs-section" id="legacy-resources">
        <div className="docs-section-heading">
          <span>02</span>
          <div>
            <p>{t('legacyScriptsLabel')}</p>
            <h2>{t('legacyScriptsSectionTitle')}</h2>
          </div>
        </div>

        <div className="legacy-resource-list">
          <article>
            <span>01</span>
            <div>
              <h3>{t('legacyGameplayTitle')}</h3>
              <p>{t('legacyGameplayDesc')}</p>
            </div>
          </article>
          <article>
            <span>02</span>
            <div>
              <h3>{t('legacySystemsTitle')}</h3>
              <p>{t('legacySystemsDesc')}</p>
            </div>
          </article>
          <article>
            <span>03</span>
            <div>
              <h3>{t('legacyUiTitle')}</h3>
              <p>{t('legacyUiDesc')}</p>
            </div>
          </article>
          <article>
            <span>04</span>
            <div>
              <h3>{t('legacyIntegrationTitle')}</h3>
              <p>{t('legacyIntegrationDesc')}</p>
            </div>
          </article>
        </div>
      </section>

      <section className="docs-section" id="legacy-catalog">
        <div className="docs-section-heading">
          <span>03</span>
          <div>
            <p>{t('legacyCatalogLabel')}</p>
            <h2>{t('legacyCatalogTitle')}</h2>
          </div>
        </div>

        <div className="legacy-project-catalog">
          <article className="legacy-project-item">
            <div className="legacy-project-badge">PR</div>
            <div className="legacy-project-copy">
              <span>Forge Legacy Resource</span>
              <h3>pr_elevator</h3>
              <p>{t('legacyPrElevatorDesc')}</p>
              <div className="legacy-project-tags">
                <span>FiveM</span><span>PR Bridge</span><span>DUI</span><span>MariaDB</span><span>Keycards</span><span>Access Control</span>
              </div>
            </div>
            <button type="button" className="docs-primary-button" onClick={onOpenPrElevator}>{t('legacyOpenDocs')}</button>
          </article>
          <article className="legacy-project-item">
            <div className="legacy-project-badge">FC</div>
            <div className="legacy-project-copy">
              <span>Forge Legacy Resource</span>
              <h3>forge-crafting</h3>
              <p>{t('legacyForgeCraftingDesc')}</p>
              <div className="legacy-project-tags">
                <span>Crafting</span><span>PR Bridge</span><span>DUI 3D</span><span>Bench Profiles</span><span>Weapon Upgrades</span><span>XP</span>
              </div>
            </div>
            <button type="button" className="docs-primary-button" onClick={onOpenForgeCrafting}>{t('legacyOpenDocs')}</button>
          </article>
          <article className="legacy-project-item">
            <div className="legacy-project-badge">GY</div>
            <div className="legacy-project-copy">
              <span>Forge Legacy Resource</span>
              <h3>forge-gym</h3>
              <p>{t('legacyForgeGymDesc')}</p>
              <div className="legacy-project-tags">
                <span>Gym</span><span>PR Bridge</span><span>Gizmo</span><span>GymPass</span><span>Skills</span><span>Ownership</span>
              </div>
            </div>
            <button type="button" className="docs-primary-button" onClick={onOpenForgeGym}>{t('legacyOpenDocs')}</button>
          </article>
        </div>
      </section>

      <section className="docs-section" id="legacy-architecture">
        <div className="docs-section-heading">
          <span>04</span>
          <div>
            <p>{t('legacyArchitectureLabel')}</p>
            <h2>{t('legacyArchitectureTitle')}</h2>
          </div>
        </div>

        <div className="legacy-architecture">
          <div className="legacy-stack-row">
            <span>01</span>
            <strong>Forge Core</strong>
            <p>{t('legacyStackCore')}</p>
          </div>
          <div className="legacy-stack-line" />
          <div className="legacy-stack-row">
            <span>02</span>
            <strong>Forge Resources</strong>
            <p>{t('legacyStackResources')}</p>
          </div>
          <div className="legacy-stack-line" />
          <div className="legacy-stack-row">
            <span>03</span>
            <strong>Forge UI Kit</strong>
            <p>{t('legacyStackUi')}</p>
          </div>
          <div className="legacy-stack-line" />
          <div className="legacy-stack-row">
            <span>04</span>
            <strong>{t('legacyStackCommunityTitle')}</strong>
            <p>{t('legacyStackCommunity')}</p>
          </div>
        </div>
      </section>

      <section className="legacy-callout">
        <div>
          <span>{t('legacyOpenLabel')}</span>
          <h2>{t('legacyOpenTitle')}</h2>
          <p>{t('legacyOpenDesc')}</p>
        </div>
        <a
          className="docs-primary-button"
          href="https://github.com/Framework-Forge"
          target="_blank"
          rel="noreferrer"
        >
          {t('legacyProjectGithub')}
        </a>
      </section>
    </div>
  );
}
