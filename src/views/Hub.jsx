import ScreenShareLink from '../components/ScreenShareLink';
import HubEditions from '../components/HubEditions';
import { useState } from 'react';


const recipeUrl = 'https://raw.githubusercontent.com/Framework-Forge/txadmin-recipe/main/forge-legacy-txadmin.yaml';
import { useI18n } from '../i18n';

export default function Hub() {
  const { locale } = useI18n();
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
    <div className="fx-downloads">
      <section id="legacy-install" className="legacy-install-section">
        <header className="fx-title">
          <small>Forge Project / Windows x64</small>
          <h1>Forge <em>Hub</em></h1>
          <p>{{'pt-BR':'Escolha como administrar sua cidade no FiveM.',en:'Choose how to manage your FiveM server.',es:'Elige cómo gestionar tu servidor FiveM.',fr:'Choisissez comment gérer votre serveur FiveM.'}[locale]}</p>
        </header>
        <HubEditions pt={locale === 'pt-BR'} />

        <div className="legacy-tx-option">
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
          <ScreenShareLink compact />
          <a href="https://github.com/Framework-Forge/forge-hub/releases" target="_blank" rel="noreferrer">Forge Hub releases ↗</a>
          <a href="https://github.com/Framework-Forge/forge-hub-advanced-releases/releases" target="_blank" rel="noreferrer">Forge Hub Advanced releases ↗</a>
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

    </div>
  );
}
