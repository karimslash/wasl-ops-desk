import { useI18n } from '../i18n/useI18n';

export function LanguageToggle() {
  const { lang, setLang, t } = useI18n();

  return (
    <button
      type="button"
      className="ghost-button"
      onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
      aria-label={t('lang.switch')}
    >
      {t('lang.switch')}
    </button>
  );
}
