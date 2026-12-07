import { useEffect, useRef, useState } from 'react';
import type { Language } from '@/data/i18n';
import { copy } from '@/data/i18n';

interface Props {
  language: Language;
}

export default function Hero({ language }: Props) {
  const [line, setLine] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const text = copy[language];

  useEffect(() => {
    setLine(0);
  }, [language]);

  useEffect(() => {
    timer.current = setTimeout(() => setLine((current) => (current + 1) % text.hero.rotating.length), 4800);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [line, text.hero.rotating.length]);

  return (
    <section className="mx-auto grid min-h-[calc(100vh-88px)] max-w-7xl grid-cols-1 gap-10 px-6 py-10 sm:px-10 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-14">
      <div className="order-2 flex flex-col justify-between self-stretch lg:order-1 lg:col-span-3 lg:py-8">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-neutral-500">{text.hero.eyebrow}</p>
          <div className="mt-10 max-w-[15rem] text-sm leading-relaxed text-neutral-600">
            <p>
              {language === 'en' && 'Portraits shaped by music, attention and the space between people.'}
              {language === 'de' && 'Porträts, geprägt von Musik, Aufmerksamkeit und dem Raum zwischen Menschen.'}
              {language === 'pl' && 'Portrety kształtowane przez muzykę, uważność i przestrzeń pomiędzy ludźmi.'}
            </p>
          </div>
        </div>
        <p className="mt-12 text-[10px] uppercase tracking-[0.18em] text-neutral-500">{text.hero.descriptor}</p>
      </div>

      <div className="order-1 flex items-center lg:order-2 lg:col-span-7">
        <div className="placeholder-frame aspect-[4/3] w-full bg-[#dedbd4] lg:aspect-[5/4]">
          <span className="px-8 text-center text-[10px] uppercase tracking-[0.18em] text-neutral-500">
            [ {text.hero.featured} ]
          </span>
          <span className="absolute bottom-4 left-4 text-[9px] uppercase tracking-[0.16em] text-neutral-400">01</span>
          <span className="absolute bottom-4 right-4 text-[9px] uppercase tracking-[0.16em] text-neutral-400">{text.hero.indexLabel}</span>
        </div>
      </div>

      <div className="order-3 flex flex-col justify-between lg:col-span-2 lg:py-8">
        <div className="flex gap-2 text-[10px] uppercase tracking-[0.18em] text-neutral-400 lg:flex-col lg:gap-3">
          <span className="text-neutral-900">01</span>
          <span>02</span>
          <span>03</span>
          <span>04</span>
        </div>
        <div className="mt-10 lg:mt-0">
          <h1 className="font-display text-4xl leading-[1.05] sm:text-5xl">
            {text.hero.fixed}
            <span key={`${language}-${line}`} className="animate-hero-word mt-1 block text-neutral-500">
              {text.hero.rotating[line]}
            </span>
          </h1>
          <div className="mt-8 h-px w-10 bg-neutral-900" />
        </div>
      </div>
    </section>
  );
}
