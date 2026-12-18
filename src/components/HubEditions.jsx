import { useRef, useState } from 'react';
import './hub-editions.css';

const standardVersion = '1.1.31';
const advancedVersion = '1.0.1';
const advancedTag = 'advanced-v' + advancedVersion;
const releases = 'https://github.com/Framework-Forge/forge-hub/releases';
const advancedReleases = 'https://github.com/Framework-Forge/forge-hub-advanced-releases/releases';
const agent = advancedReleases + '/latest/download/';

function Glyph({ name }) {
  const paths = {
    local: 'M3 4h18v12H3zM12 16v4m-4 0h8M7 8l2 2-2 2m5 0h4',
    remote: 'M8 3h8v6H8zM3 16h6v5H3zM15 16h6v5h-6zM12 9v3m-6 4v-4h12v4',
    download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
    prev: 'M20 12H4m7-7-7 7 7 7',
    next: 'M4 12h16m-7-7 7 7-7 7',
  };
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}

function Edition({ advanced, pt }) {
  const name = advanced ? 'Forge Hub Advanced' : 'Forge Hub';
  const tag = advanced ? advancedTag : standardVersion;
  const version = advanced ? advancedVersion : standardVersion;
  const channel = advanced ? advancedReleases : releases;
  const asset = channel + '/download/' + tag + '/';
  const setup = (advanced ? 'Forge-Hub-Advanced-' : 'Forge.Project_') + version + '_x64-setup.zip';
  const portable = (advanced ? 'Forge-Hub-Advanced-' : 'ForgeHub-') + version + '-Portable.zip';
  const label = advanced ? (pt ? 'Várias cidades e VPS' : 'Multiple servers & VPS') : (pt ? 'Recomendado para começar' : 'Recommended for beginners');
  return (
    <article id={advanced ? 'legacy-advanced' : undefined} className={'edition' + (advanced ? ' edition-advanced' : '')}>
      <div className="edition-label"><Glyph name={advanced ? 'remote' : 'local'} />{label}</div>
      <h3>Forge Hub{advanced && <em> Advanced</em>}</h3>
      <p>{advanced
        ? (pt ? 'Tudo do Hub, com uma central para controlar várias cidades pelo PC, mesmo quando elas rodam em VPS diferentes.' : 'Everything in Hub, plus a control center for managing multiple servers from your PC, even across different VPS hosts.')
        : (pt ? 'Instale sua primeira cidade, configure os scripts e acompanhe o console no PC onde a base está rodando.' : 'Install your first server, configure scripts and follow the console on the PC running your server.')}</p>
      <a className="edition-download" href={asset + setup}><Glyph name="download" />{pt ? 'Baixar ' : 'Download '}{name}</a>
      <div className="edition-meta">
        <span>Windows x64</span>
        <a href={asset + portable} aria-label={name + ' portable'}>{pt ? 'Portátil' : 'Portable'}</a>
        <a href={channel + '/tag/' + tag} aria-label={name + ' v' + version} target="_blank" rel="noreferrer">v{version} ↗</a>
      </div>
    </article>
  );
}

function Tour({ pt }) {
  const [index, setIndex] = useState(0);
  const touch = useRef(null);
  const slides = pt ? [
    ['Controle sua VPS pelo PC', 'No Advanced, abra Central de cidades e clique em Baixar agente. Execute o agente na VPS. No PC, clique em Vincular máquina e digite o código na VPS.'],
    ['Alterne entre cidades', 'Cadastre cada base em sua própria pasta, com uma porta diferente na mesma máquina. Escolha a cidade na central para ver a lotação, consultar os logs ou reiniciar o servidor.'],
    ['Compartilhe o acesso', 'Defina quem pode acompanhar ou operar cada cidade. Para consultar pelo celular, gere um código em Acesso móvel. A sessão dura uma hora.'],
  ] : [
    ['Manage your VPS from your PC', 'In Advanced, open Central de cidades and select Baixar agente. Run the agent on your VPS. Select Vincular máquina on your PC and enter the code on the VPS.'],
    ['Switch between servers', 'Register separate folders and use a different port for each server on the same host. Select a server to see player counts, review logs or restart it.'],
    ['Share access', 'Choose who can view or operate each server. To check in from a phone, generate a code in Acesso móvel. Mobile sessions last one hour.'],
  ];
  const step = delta => setIndex(i => (i + delta + slides.length) % slides.length);
  const labels = [['PC', 'VPS'], ['A', 'B'], [pt ? 'Equipe' : 'Team', pt ? 'Celular' : 'Mobile']][index];
  return (
    <section className="edition-tour" aria-label="Forge Hub Advanced" aria-roledescription={pt ? 'carrossel' : 'carousel'}
      onKeyDown={event => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          step(event.key === 'ArrowRight' ? 1 : -1);
        }
      }}
      onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null; }}
      onTouchEnd={event => {
        if (!touch.current) return;
        const dx = event.changedTouches[0].clientX - touch.current.clientX;
        const dy = event.changedTouches[0].clientY - touch.current.clientY;
        if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.5)) step(dx < 0 ? 1 : -1);
        touch.current = null;
      }}>
      <div className="edition-map" key={index} aria-hidden="true">
        <span>{labels[0]}</span><i /><b><Glyph name="remote" /></b><i /><span>{labels[1]}</span>
      </div>
      <div className="tour-body">
        <div className="tour-nav">
          <strong>ADVANCED &nbsp; / &nbsp; 0{index + 1} — 03</strong>
          <button type="button" aria-label={pt ? 'Anterior' : 'Previous'} onClick={() => step(-1)}><Glyph name="prev" /></button>
          <button type="button" aria-label={pt ? 'Próximo' : 'Next'} onClick={() => step(1)}><Glyph name="next" /></button>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div className="tour-copy" key={index}><h3>{slides[index][0]}</h3><p>{slides[index][1]}</p></div>
        </div>
        <div className="edition-meta">
          <span>{pt ? 'Agente para VPS' : 'VPS agent'} · x64</span>
          <a href={agent + 'forge-agent.exe'}>Windows .exe ↓</a>
          <a href={agent + 'forge-agent'}>Linux ↓</a>
          <a href={advancedReleases + '/latest'} target="_blank" rel="noreferrer">{pt ? 'ZIP e guia' : 'ZIP & guide'} ↗</a>
        </div>
      </div>
    </section>
  );
}

export default function HubEditions({ pt }) {
  return <div className="hub-editions">
    <div className="edition-grid"><Edition pt={pt} /><Edition pt={pt} advanced /></div>
    <Tour pt={pt} />
  </div>;
}
