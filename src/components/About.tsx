import type { Language } from '@/data/i18n';
import { copy } from '@/data/i18n';
import { links } from '@/data/portfolio';

interface Props {
  language: Language;
}

export default function About({ language }: Props) {
  const text = copy[language].about;

  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-28 sm:px-10">
      <div className="hairline border-t" />
      <div className="grid gap-16 pt-16 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4">
          <div className="placeholder-frame aspect-[3/4] max-w-xs">
            <span className="text-[10px] uppercase tracking-[0.18em] text-neutral-500">[ {text.portrait} ]</span>
          </div>
          <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-neutral-500">[ {text.caption} ]</p>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          <h2 className="font-display text-4xl sm:text-5xl">{text.title}</h2>
          <div className="mt-8 space-y-6 text-sm leading-relaxed text-neutral-600">
            {text.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>

          <div className="mt-10 flex flex-wrap gap-6">
            <a href={`mailto:${links.email}`} className="link-quiet link-quiet-active">{text.emailLink}</a>
            <a href={links.instagram} target="_blank" rel="noreferrer" className="link-quiet">{text.recentWork}</a>
            <a href={links.facebook} target="_blank" rel="noreferrer" className="link-quiet">Facebook ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}
