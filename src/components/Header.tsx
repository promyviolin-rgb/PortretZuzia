import type { Language } from '@/data/i18n';
import { languageLabels } from '@/data/i18n';

interface Props {
  language: Language;
  onLanguageChange: (language: Language) => void;
}

export default function Header({ language, onLanguageChange }: Props) {
  return (
    <header className="relative z-40 mx-auto flex max-w-[1600px] items-center justify-between px-6 py-6 sm:px-10 lg:px-14">
      <span className="font-display text-lg tracking-tight">Zuzanna Specjal</span>
      <div className="flex items-center gap-3" aria-label="Choose language">
        {(Object.keys(languageLabels) as Language[]).map((item) => (
          <button
            key={item}
            onClick={() => onLanguageChange(item)}
            className={`text-[10px] uppercase tracking-[0.16em] transition-colors ${language === item ? 'text-neutral-900' : 'text-neutral-400 hover:text-neutral-700'}`}
            aria-label={`Switch to ${languageLabels[item]}`}
            aria-pressed={language === item}
          >
            {languageLabels[item]}
          </button>
        ))}
      </div>
    </header>
  );
}
