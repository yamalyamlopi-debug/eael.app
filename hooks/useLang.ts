import { useState, useCallback } from 'react';
import { Translations, Lang } from '../constants/translations';

export function useLang() {
  const [lang, setLangState] = useState<Lang>('en');

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
  }, []);

  const t = Translations[lang];
  const isAr = lang === 'ar';

  return { lang, setLang, t, isAr };
}
