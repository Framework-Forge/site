import { useI18n } from '../i18n';

const HUB_RELEASES = 'https://github.com/Framework-Forge/forge-hub/releases';
const TXADMIN_RECIPE = 'https://github.com/Framework-Forge/txadmin-recipe/blob/main/forge-legacy-txadmin.yaml';
const TXADMIN_RAW = 'https://raw.githubusercontent.com/Framework-Forge/txadmin-recipe/main/forge-legacy-txadmin.yaml';

const copy = {
  'pt-BR': {
    eyebrow: 'COMECE COM A FORGE LEGACY',
    title: 'Instale do seu jeito.',
    lead: 'A Forge Legacy pode ser instalada pelo Forge Hub — a experiência recomendada e completa — ou diretamente pelo txAdmin através da recipe oficial.',
    recommended: 'RECOMENDADO',
    hubTitle: 'Forge Hub',
    hubText: 'Aplicativo desktop da Forge que centraliza criação, instalação, configuração e administração do servidor. Ele reduz a quantidade de programas e janelas que o administrador precisa manter abertas no dia a dia.',
    hubButton: 'Baixar Forge Hub',
    hubRelease: 'Versões oficiais no GitHub',
    txTitle: 'Recipe txAdmin',
    txText: 'Para quem prefere o fluxo tradicional do txAdmin. Use a recipe oficial da Forge Legacy como Remote URL Template e faça o deploy diretamente pelo painel.',
    txButton: 'Abrir recipe no GitHub',
    rawLabel: 'Remote URL Template',
    why: 'Por que usar o Forge Hub?',
    whyLead: 'O Hub não é apenas um instalador. Ele foi pensado como uma central operacional para o administrador Forge.',
    features: [
      ['Criação guiada', 'Prepara novos projetos Forge e conduz o setup inicial do servidor.'],
      ['Console integrado', 'Inicia, reinicia e encerra o FXServer, acompanha logs ao vivo e permite enviar comandos sem abrir outro terminal.'],
      ['Recursos e scripts', 'Lista os resources do servidor e oferece ações de start, stop, restart, busca e acesso rápido às configurações.'],
      ['Loja Forge', 'Consulta scripts da Forge e da comunidade, releases disponíveis, versões instaladas e atualizações.'],
      ['Analytics', 'Centraliza jogadores, uptime, CPU, memória, desconexões, hitches e histórico de desempenho.'],
      ['Saúde e recuperação', 'Monitora o processo do FXServer, host/VPS e oferece auto-recovery controlado para quedas inesperadas.'],
      ['Ferramentas', 'Ajuda a preparar dependências comuns como MariaDB, VS Code, HeidiSQL, Git, 7-Zip, VC++ Redistributable e Node.js LTS.'],
      ['Menos programas abertos', 'Reúne tarefas recorrentes de administração em uma única aplicação, simplificando a rotina operacional.'],
    ],
    galleryEyebrow: 'FORGE HUB',
    galleryTitle: 'Conheça a central por dentro.',
    galleryLead: 'Algumas das áreas disponíveis no Forge Hub para instalação, operação e manutenção de servidores Forge.',
    gallery: [
      ['overview.png', 'Início e criação de projeto', 'Acesso rápido para iniciar um novo projeto, comunidade, documentação e informações do ambiente Forge.'],
      ['console.png', 'Console do FXServer', 'Logs em tempo real, atalhos de comando e controles para iniciar, reiniciar e parar o servidor.'],
      ['analytics.png', 'Analytics do servidor', 'Jogadores, uptime, CPU, RAM, motivos de desconexão, hitches e séries históricas.'],
      ['resources.png', 'Recursos e scripts', 'Gerenciamento visual dos resources com start, stop, restart, busca e edição de configuração.'],
      ['health.png', 'Desempenho e saúde', 'Métricas do processo e do host/VPS, disco disponível e auto-recovery com limite de segurança.'],
      ['store.png', 'Loja de scripts', 'Catálogo de scripts Forge e comunidade com releases, versão instalada e atualização.'],
      ['tools.png', 'Ferramentas e instaladores', 'Atalhos para preparar ferramentas e dependências comuns do ambiente de desenvolvimento e servidor.'],
    ],
    choose: 'Qual caminho escolher?',
    chooseHub: 'Use o Forge Hub se você quer a experiência mais completa: instalação + operação + manutenção em um único lugar.',
    chooseTx: 'Use a recipe do txAdmin se você já trabalha com txAdmin e quer apenas fazer o deploy tradicional da Forge Legacy.',
  },
  en: {
    eyebrow: 'START WITH FORGE LEGACY',
    title: 'Install it your way.',
    lead: 'Forge Legacy can be installed with Forge Hub — the recommended complete experience — or directly through txAdmin using the official recipe.',
    recommended: 'RECOMMENDED',
    hubTitle: 'Forge Hub',
    hubText: 'Forge desktop application that centralizes server creation, installation, configuration and administration, reducing the number of separate tools administrators need to keep open.',
    hubButton: 'Download Forge Hub',
    hubRelease: 'Official GitHub releases',
    txTitle: 'txAdmin Recipe',
    txText: 'For administrators who prefer the traditional txAdmin workflow. Use the official Forge Legacy recipe as a Remote URL Template.',
    txButton: 'Open recipe on GitHub',
    rawLabel: 'Remote URL Template',
    why: 'Why Forge Hub?',
    whyLead: 'Hub is more than an installer. It is designed as an operational control center for Forge administrators.',
    features: [
      ['Guided creation', 'Creates new Forge projects and guides the initial server setup.'],
      ['Integrated console', 'Starts, restarts and stops FXServer, streams logs and sends commands without another terminal.'],
      ['Resources & scripts', 'Lists server resources with start, stop, restart, search and configuration shortcuts.'],
      ['Forge store', 'Checks Forge/community scripts, releases, installed versions and available updates.'],
      ['Analytics', 'Centralizes players, uptime, CPU, memory, disconnects, hitches and performance history.'],
      ['Health & recovery', 'Monitors FXServer and host/VPS health with controlled automatic recovery.'],
      ['Tools', 'Helps prepare MariaDB, VS Code, HeidiSQL, Git, 7-Zip, VC++ Redistributable and Node.js LTS.'],
      ['Fewer open programs', 'Brings common administration tasks into one application and simplifies daily operations.'],
    ],
    galleryEyebrow: 'FORGE HUB',
    galleryTitle: 'See the control center.',
    galleryLead: 'A look at the areas available for installation, operation and maintenance of Forge servers.',
    gallery: [
      ['overview.png', 'Home & project creation', 'Quick access to create projects, community, documentation and Forge environment information.'],
      ['console.png', 'FXServer console', 'Live logs, command shortcuts and server start/restart/stop controls.'],
      ['analytics.png', 'Server analytics', 'Players, uptime, CPU, RAM, disconnect reasons, hitches and historical charts.'],
      ['resources.png', 'Resources & scripts', 'Visual resource management with start, stop, restart, search and config access.'],
      ['health.png', 'Performance & health', 'Process and host/VPS metrics, disk space and guarded auto-recovery.'],
      ['store.png', 'Script store', 'Forge/community catalog with releases, installed versions and updates.'],
      ['tools.png', 'Tools & installers', 'Prepare common server and development dependencies.'],
    ],
    choose: 'Which one should I use?',
    chooseHub: 'Choose Forge Hub for the complete installation + operation + maintenance experience.',
    chooseTx: 'Choose the txAdmin recipe if you already use txAdmin and only need the traditional Forge Legacy deployment.',
  }
};

export default function LegacyInstallHub() {
  const { locale } = useI18n();
  const t = copy[locale] || copy.en;
  const asset = (name) => `${import.meta.env.BASE_URL}forge-hub/${name}`;

  return (
    <section className="legacy-install" id="legacy-install">
      <div className="legacy-install-heading">
        <span>{t.eyebrow}</span>
        <h2>{t.title}</h2>
        <p>{t.lead}</p>
      </div>

      <div className="legacy-install-options">
        <article className="legacy-install-card legacy-install-card--hub">
          <div className="legacy-install-card-top">
            <span className="legacy-install-badge">{t.recommended}</span>
            <span className="legacy-install-icon">FH</span>
          </div>
          <h3>{t.hubTitle}</h3>
          <p>{t.hubText}</p>
          <div className="legacy-install-actions">
            <a className="legacy-install-primary" href={HUB_RELEASES} target="_blank" rel="noreferrer">{t.hubButton} ↗</a>
            <small>{t.hubRelease}</small>
          </div>
        </article>

        <article className="legacy-install-card">
          <div className="legacy-install-card-top">
            <span className="legacy-install-kicker">TXADMIN</span>
            <span className="legacy-install-icon">TX</span>
          </div>
          <h3>{t.txTitle}</h3>
          <p>{t.txText}</p>
          <a className="legacy-install-secondary" href={TXADMIN_RECIPE} target="_blank" rel="noreferrer">{t.txButton} ↗</a>
          <div className="legacy-recipe-url">
            <span>{t.rawLabel}</span>
            <code>{TXADMIN_RAW}</code>
          </div>
        </article>
      </div>

      <div className="legacy-install-subheading">
        <span>FORGE HUB</span>
        <h3>{t.why}</h3>
        <p>{t.whyLead}</p>
      </div>

      <div className="legacy-hub-features">
        {t.features.map(([title, description], index) => (
          <article key={title}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <div><strong>{title}</strong><p>{description}</p></div>
          </article>
        ))}
      </div>

      <div className="legacy-choice">
        <strong>{t.choose}</strong>
        <div><span>FORGE HUB</span><p>{t.chooseHub}</p></div>
        <div><span>TXADMIN</span><p>{t.chooseTx}</p></div>
      </div>

      <div className="legacy-gallery-heading">
        <span>{t.galleryEyebrow}</span>
        <h3>{t.galleryTitle}</h3>
        <p>{t.galleryLead}</p>
      </div>

      <div className="legacy-hub-gallery">
        {t.gallery.map(([image, title, description], index) => (
          <figure className={index === 0 ? 'legacy-hub-shot legacy-hub-shot--wide' : 'legacy-hub-shot'} key={image}>
            <a href={asset(image)} target="_blank" rel="noreferrer">
              <img src={asset(image)} alt={title} loading="lazy" />
            </a>
            <figcaption><strong>{title}</strong><span>{description}</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
