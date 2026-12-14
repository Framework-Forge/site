import { useState } from 'react';
import ForgeFlame3D from '../components/ForgeFlame3D';

const recipeUrl = 'https://raw.githubusercontent.com/Framework-Forge/txadmin-recipe/main/forge-legacy-txadmin.yaml';
import { useI18n } from '../i18n';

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
  const [copyStatus, setCopyStatus] = useState({});
  async function copyRecipe(key, value) {
    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(prev => ({ ...prev, [key]: 'ok' }));
    } catch {
      setCopyStatus(prev => ({ ...prev, [key]: 'error' }));
    }
  }
  const copyLabel = (key, label) => copyStatus[key] === 'ok' ? (locale === 'pt-BR' ? 'Copiado!' : 'Copied!') : copyStatus[key] === 'error' ? (locale === 'pt-BR' ? 'Falha ao copiar' : 'Copy failed') : label;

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
            <a
              className="docs-primary-button"
              href="https://github.com/Framework-Forge"
              target="_blank"
              rel="noreferrer"
            >
              {t('legacyProjectGithub')}
            </a>
            <a className="docs-secondary-button" href="#legacy/install">
              {locale === 'pt-BR' ? 'Instalar Forge Legacy' : 'Install Forge Legacy'}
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

        <div className="legacy-hero-card">
          <div className="legacy-logo-shell">
            <ForgeFlame3D />
          </div>
          <div className="legacy-hero-card-copy">
            <span>{t('legacyProjectIdentity')}</span>
            <strong>Forge Legacy</strong>
            <p>{t('legacyProjectIdentityDesc')}</p>
          </div>
        </div>
      </section>


      <section className="docs-section legacy-install-section" id="legacy-install">
        <div className="docs-section-heading">
          <span>01</span>
          <div>
            <p>{locale === 'pt-BR' ? 'Instalação oficial' : 'Official installation'}</p>
            <h2>{locale === 'pt-BR' ? 'Escolha como instalar e administrar sua Forge Legacy.' : 'Choose how to install and manage Forge Legacy.'}</h2>
          </div>
        </div>

        <div className="docs-prose legacy-install-lead">
          <p>{locale === 'pt-BR'
            ? 'Use a recipe do txAdmin para um deploy tradicional ou o Forge Hub para uma experiência integrada de instalação, configuração e administração do servidor.'
            : 'Use the txAdmin recipe for a traditional deployment or Forge Hub for an integrated installation, configuration and server-management experience.'}</p>
        </div>

        <div className="legacy-install-grid">
          <article className="legacy-install-card legacy-install-card--hub">
            <div className="legacy-install-card-top">
              <span className="legacy-install-icon">FH</span>
              <span className="legacy-install-badge">{locale === 'pt-BR' ? 'Recomendado' : 'Recommended'}</span>
            </div>
            <h3>Forge Hub</h3>
            <p>{locale === 'pt-BR'
              ? 'Aplicativo desktop da Forge que automatiza a criação e configuração do servidor e continua útil depois do deploy como central administrativa.'
              : 'Forge desktop application that automates server creation/configuration and remains useful after deployment as an administration center.'}</p>
            <a className="docs-primary-button" href="https://github.com/Framework-Forge/forge-hub/releases" target="_blank" rel="noreferrer">
              {locale === 'pt-BR' ? 'Baixar Forge Hub' : 'Download Forge Hub'}
            </a>
          </article>

          <article className="legacy-install-card">
            <div className="legacy-install-card-top">
              <span className="legacy-install-icon">TX</span>
              <span className="legacy-install-badge legacy-install-badge--neutral">{locale === 'pt-BR' ? 'Instalação direta' : 'Direct install'}</span>
            </div>
            <h3>{locale === 'pt-BR' ? 'Recipe txAdmin' : 'txAdmin Recipe'}</h3>
            <p>{locale === 'pt-BR'
              ? 'Para quem prefere o fluxo tradicional do txAdmin usando Remote URL Template e a recipe oficial da Forge Legacy.'
              : 'For administrators who prefer the traditional txAdmin Remote URL Template flow using the official Forge Legacy recipe.'}</p>
            <div className="legacy-recipe-url">
              <label htmlFor="legacy-recipe-address">Remote URL Template</label>
              <div className="legacy-recipe-row">
                <input id="legacy-recipe-address" readOnly value={recipeUrl} onFocus={event => event.target.select()} />
                <button type="button" className="legacy-recipe-copy" onClick={() => copyRecipe('url', recipeUrl)} aria-label={copyLabel('url', locale === 'pt-BR' ? 'Copiar URL' : 'Copy URL')} title={copyLabel('url', locale === 'pt-BR' ? 'Copiar URL' : 'Copy URL')}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {copyStatus.url === 'ok' ? <path d="m5 12 4 4L19 6" /> : <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></>}
                  </svg>
                </button>
              </div>
              {copyStatus.url && <span className="legacy-recipe-feedback" role="status">{copyLabel('url', '')}</span>}
            </div>
          </article>
        </div>

        <div className="legacy-install-direct">
          <span>{locale === 'pt-BR' ? 'Links oficiais' : 'Official links'}</span>
          <a href="https://github.com/Framework-Forge/forge-hub/releases" target="_blank" rel="noreferrer">Forge Hub releases ↗</a>
        </div>

        <div className="legacy-hub-detail">
          <div>
            <span>FORGE HUB</span>
            <h3>{locale === 'pt-BR' ? 'Uma central para administrar seu servidor Forge.' : 'One center to manage your Forge server.'}</h3>
            <p>{locale === 'pt-BR'
              ? 'O Hub reduz a quantidade de programas separados que o administrador precisa manter abertos e concentra instalação, operação, monitoramento e manutenção.'
              : 'Hub reduces the number of separate programs administrators need to keep open by centralizing installation, operation, monitoring and maintenance.'}</p>
          </div>
          <div className="legacy-hub-feature-grid">
            {[
              locale === 'pt-BR' ? 'Criar e configurar projetos Forge' : 'Create and configure Forge projects',
              locale === 'pt-BR' ? 'Iniciar, parar e reiniciar o FXServer' : 'Start, stop and restart FXServer',
              locale === 'pt-BR' ? 'Console e comandos em tempo real' : 'Real-time console and commands',
              locale === 'pt-BR' ? 'Analytics, hitches e jogadores conectados' : 'Analytics, hitches and connected players',
              locale === 'pt-BR' ? 'Monitorar CPU, RAM, disco e saúde do processo' : 'Monitor CPU, RAM, disk and process health',
              locale === 'pt-BR' ? 'Auto-Recovery do FXServer' : 'FXServer Auto-Recovery',
              locale === 'pt-BR' ? 'Gerenciar resources e editar configurações' : 'Manage resources and edit configuration',
              locale === 'pt-BR' ? 'Loja de scripts Forge e da comunidade' : 'Forge and community script store',
              locale === 'pt-BR' ? 'Consultar releases e atualizações' : 'Check releases and updates',
              locale === 'pt-BR' ? 'Instaladores e ferramentas do ambiente FiveM' : 'FiveM environment installers and tools',
            ].map((feature) => <div key={feature}><span>✓</span><p>{feature}</p></div>)}
          </div>
        </div>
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

      <section className="docs-section">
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

      <section className="docs-section">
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

      <section className="docs-section">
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
