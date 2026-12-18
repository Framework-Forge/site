import { useI18n } from '../i18n';
import ScreenShareLink from './ScreenShareLink';
import './highlights.css';

const labels = {
  'pt-BR': ['Destaques', 'Novo', 'Baixar'],
  en: ['Highlights', 'New', 'Download'],
  es: ['Destacados', 'Nuevo', 'Descargar'],
  fr: ['À la une', 'Nouveau', 'Télécharger'],
};

function Icon({ name }) {
  const paths = {
    download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
    layers: 'M12 3 2 8l10 5 10-5-10-5ZM2 12l10 5 10-5M2 16l10 5 10-5',
    code: 'm7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  };
  return <svg width="17" height="17" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}

export default function Highlights() {
  const { locale } = useI18n();
  const [title, fresh, download] = labels[locale] || labels.en;
  const repeat = event => {
    if (window.location.hash === event.currentTarget.hash) {
      const target = window.location.hash === '#legacy/advanced' ? 'legacy-advanced' : 'legacy-install';
      document.getElementById(target)?.scrollIntoView({ block: 'start' });
    }
  };
  return (
    <nav className="forge-highlights" aria-label={title}>
      <div className="forge-highlights-inner">
        <ScreenShareLink top />
        <a href="#legacy/install" onClick={repeat} aria-label={download + ' Forge Hub'}>
          <Icon name="download" /><span><span className="forge-long">Forge </span>Hub</span>
        </a>
        <a href="#legacy/advanced" onClick={repeat} aria-label={download + ' Forge Hub Advanced'}>
          <Icon name="layers" /><span>Advanced</span><small>{fresh}</small>
        </a>
        <a className="forge-code-link" href="https://github.com/Framework-Forge" target="_blank" rel="noopener noreferrer">
          <Icon name="code" /> GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
    </nav>
  );
}
