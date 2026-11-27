import { useLanguage } from '../context/LanguageContext';

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className={`inline-flex items-center rounded-md border border-brand-900/15 bg-white/80 p-0.5 text-xs ${className}`}
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`px-2 py-1 rounded font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          language === 'en' ? 'bg-brand-600 text-white' : 'text-ink-700 hover:text-ink-900'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage('sw')}
        aria-pressed={language === 'sw'}
        className={`px-2 py-1 rounded font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          language === 'sw' ? 'bg-brand-600 text-white' : 'text-ink-700 hover:text-ink-900'
        }`}
      >
        SW
      </button>
    </div>
  );
}
