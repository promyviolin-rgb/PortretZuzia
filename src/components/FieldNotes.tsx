import type { Language } from '@/data/i18n';
import { copy } from '@/data/i18n';

interface Props {
  language: Language;
}

export default function FieldNotes({ language }: Props) {
  const text = copy[language].notes;

  return (
    <section id="notes" className="mx-auto max-w-[1600px] px-6 py-28 sm:px-10 lg:px-14">
      <div className="grid gap-12 border-t border-neutral-300/70 pt-6 lg:grid-cols-[150px_minmax(0,1fr)] lg:gap-10">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-neutral-500">{text.title}</p>
        </div>
        <div>
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="font-display max-w-xl text-4xl leading-[1.05] sm:text-5xl">{text.intro}</h2>
            <a href="https://www.instagram.com/zuzannaspecjal/" target="_blank" rel="noreferrer" className="link-quiet link-quiet-active shrink-0">@zuzannaspecjal ↗</a>
          </div>

          <div className="mt-16 grid gap-x-10 gap-y-12 md:grid-cols-3">
            {text.entries.map((entry, index) => (
              <article key={entry.url} className="group border-t border-neutral-300/70 pt-4">
                <a href={entry.url} target="_blank" rel="noreferrer" className="block">
                  <div className={`placeholder-frame mb-5 aspect-[4/3] transition-opacity duration-500 group-hover:opacity-75 ${index === 1 ? 'bg-[#ddd8cf]' : 'bg-[#e8e4dd]'}`}>
                    <span className="text-[9px] uppercase tracking-[0.16em] text-neutral-500">[ Instagram post {String(index + 1).padStart(2, '0')} ]</span>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl leading-tight transition-opacity group-hover:opacity-60">{entry.title}</h3>
                      <p className="mt-2 text-sm text-neutral-600">{entry.body}</p>
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.14em] text-neutral-400">{entry.date}</span>
                  </div>
                  <p className="mt-5 text-[10px] uppercase tracking-[0.16em] text-neutral-500">{text.read}</p>
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
