import { useI18n } from '../i18n';

const labels = {
  'pt-BR': ['Compartilhar tela', 'Criar ou entrar em uma sala em outra aba'],
  en: ['Share screen', 'Create or join a room in a new tab'],
  es: ['Compartir pantalla', 'Crear una sala o entrar en otra pestaña'],
  fr: ['Partager l’écran', 'Créer ou rejoindre un salon dans un nouvel onglet'],
};

export default function ScreenShareLink({ sidebar = false, compact = false, top = false, digital = false }) {
  const { locale } = useI18n();
  const [screen, hint] = labels[locale] || labels.en;
  const label = digital ? {'pt-BR':'Compartilhamento digital',en:'Digital sharing',es:'Compartir pantalla',fr:'Partage d’écran'}[locale] : screen;
  const style = sidebar ? 'showcase-menu-item docs-menu-button' : (compact || top) ? '' : 'docs-secondary-button';
  return (
    <a className={style + ' forge-screen-link'}
       href="https://forgie.srv2261977.hstgr.cloud/tela"
       target="_blank" rel="noopener noreferrer"
       aria-label={label} title={screen + ' · ' + hint}>
      {!compact && (
        <svg className={sidebar ? 'showcase-menu-item-icon' : undefined} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="4" width="20" height="14" rx="2" />
          <path d="M8 21h8M12 14V8m-3 3 3-3 3 3" />
        </svg>
      )}
      <span className={sidebar ? 'showcase-menu-item-text' : undefined}>{label} <span aria-hidden="true">↗</span></span>
    </a>
  );
}
