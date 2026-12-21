import {useI18n} from './i18n';

export function useWords(){
  const {locale}=useI18n();
  return (pt,en,es,fr)=>({'pt-BR':pt,en,es,fr}[locale] || en);
}
