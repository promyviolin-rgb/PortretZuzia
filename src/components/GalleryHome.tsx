import { useEffect, useRef, useState } from 'react';
import type { Language } from '@/data/i18n';
import { categoryLabels, copy, getSeriesText } from '@/data/i18n';
import { CATEGORY_ORDER } from '@/data/portfolio';
import type { Category, Series } from '@/data/portfolio';

interface Props {
  language: Language;
  seriesList: Series[];
  onNavigate: (section: string) => void;
  onOpen: (series: Series) => void;
}

type Filter = Category | 'all';

export default function GalleryHome({ language, seriesList, onNavigate, onOpen }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [filter, setFilter] = useState<Filter>('all');
  const [line, setLine] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const text = copy[language];
  const visibleSeries = filter === 'all' ? seriesList : seriesList.filter((item) => item.category === filter);
  const activeSeries = visibleSeries[activeIndex] ?? visibleSeries[0];
  const activeText = getSeriesText(language, activeSeries);
  const categories: Filter[] = ['all', ...CATEGORY_ORDER];

  useEffect(() => {
    setLine(0);
  }, [language]);

  useEffect(() => {
    setActiveIndex(0);
  }, [filter]);

  useEffect(() => {
    timer.current = setTimeout(() => setLine((current) => (current + 1) % text.hero.rotating.length), 5200);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [line, text.hero.rotating.length]);

  const moveSeries = (direction: number) => {
    setActiveIndex((current) => (current + direction + visibleSeries.length) % visibleSeries.length);
  };

  return (
    <section id="work" className="mx-auto grid min-h-[calc(100vh-88px)] max-w-[1600px] grid-cols-1 gap-8 px-6 pb-8 sm:px-10 lg:grid-cols-[150px_minmax(0,1fr)_84px] lg:gap-10 lg:px-14 lg:pb-12">
      <aside className="order-2 flex flex-col justify-between lg:order-1">
        <div>
          <nav className="flex flex-wrap gap-x-5 gap-y-3 text-[10px] uppercase tracking-[0.18em] lg:flex-col lg:gap-3">
            <button onClick={() => onNavigate('work')} className="text-left text-neutral-900 transition-opacity hover:opacity-50">{text.nav.work}</button>
            <button onClick={() => onNavigate('about')} className="text-left text-neutral-500 transition-colors hover:text-neutral-900">{text.nav.about}</button>
            <button onClick={() => onNavigate('notes')} className="text-left text-neutral-500 transition-colors hover:text-neutral-900">{text.nav.notes}</button>
            <button onClick={() => onNavigate('contact')} className="text-left text-neutral-500 transition-colors hover:text-neutral-900">{text.nav.contact}</button>
          </nav>

          <div className="mt-10 border-t border-neutral-300/70 pt-4 lg:mt-16">
            <p className="text-[9px] uppercase tracking-[0.16em] text-neutral-400">{text.work.browse}</p>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 lg:flex-col lg:gap-2">
              {categories.map((category) => {
                const label = category === 'all' ? text.work.all : categoryLabels[language][category];
                return (
                  <button
                    key={category}
                    onClick={() => setFilter(category)}
                    className={`text-left text-[10px] uppercase tracking-[0.14em] transition-colors ${filter === category ? 'text-neutral-900' : 'text-neutral-400 hover:text-neutral-800'}`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="hidden max-w-[10rem] lg:block">
          <p className="text-sm leading-relaxed text-neutral-600">{text.hero.statement}</p>
          <div className="mt-6 h-px w-8 bg-neutral-900" />
          <p className="mt-4 text-[10px] uppercase tracking-[0.18em] text-neutral-500">{text.hero.descriptor}</p>
        </div>
      </aside>

      <div className="order-1 flex min-h-0 flex-col justify-center lg:order-2">
        <div className="mb-6 flex items-end justify-between lg:hidden">
          <div>
            <h1 className="font-display text-4xl leading-none">{text.hero.fixed}</h1>
            <span key={`${language}-${line}`} className="animate-hero-word mt-2 block font-display text-2xl text-neutral-500">{text.hero.rotating[line]}</span>
          </div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-neutral-500">{text.hero.descriptor}</p>
        </div>

        <button onClick={() => onOpen(activeSeries)} className="group relative block w-full text-left" aria-label={`${text.work.open}: ${activeText.title}`}>
          <div key={activeSeries.id} className="placeholder-frame animate-gallery-image aspect-[4/3] w-full bg-[#dedbd4] lg:aspect-[16/9]">
            <span className="px-8 text-center text-[10px] uppercase tracking-[0.18em] text-neutral-500 transition-colors group-hover:text-neutral-800">[ {text.hero.featured} ]</span>
            <span className="absolute bottom-4 left-4 text-[9px] uppercase tracking-[0.16em] text-neutral-400">{String(activeIndex + 1).padStart(2, '0')}</span>
            <span className="absolute bottom-4 right-4 text-[9px] uppercase tracking-[0.16em] text-neutral-400">{activeText.title}</span>
          </div>
          <div className="mt-3 flex items-baseline justify-between text-[10px] uppercase tracking-[0.16em] text-neutral-500">
            <span>{categoryLabels[language][activeSeries.category]}</span>
            <span>{activeText.year}</span>
          </div>
        </button>

        <div className="mt-6 flex items-center justify-center gap-5 text-[10px] uppercase tracking-[0.16em] text-neutral-500">
          <button onClick={() => moveSeries(-1)} aria-label="Previous series" className="transition-colors hover:text-neutral-900">←</button>
          <span>{String(activeIndex + 1).padStart(2, '0')} / {String(visibleSeries.length).padStart(2, '0')}</span>
          <button onClick={() => moveSeries(1)} aria-label="Next series" className="transition-colors hover:text-neutral-900">→</button>
        </div>
      </div>

      <aside className="order-3 flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:justify-center lg:gap-3 lg:overflow-visible lg:pb-0">
        {visibleSeries.map((item, index) => {
          const localized = getSeriesText(language, item);
          return (
            <button
              key={item.id}
              onClick={() => setActiveIndex(index)}
              className={`group relative h-12 w-20 shrink-0 overflow-hidden border transition-all duration-300 lg:h-14 lg:w-full ${index === activeIndex ? 'border-neutral-900' : 'border-transparent opacity-55 hover:opacity-100'}`}
              aria-label={`${text.work.open}: ${localized.title}`}
              aria-pressed={index === activeIndex}
            >
              <span className="absolute inset-0 flex items-center justify-center bg-[#e0ddd6] text-[8px] uppercase tracking-[0.12em] text-neutral-500">{String(index + 1).padStart(2, '0')}</span>
              <span className="absolute inset-x-0 bottom-0 truncate bg-[#f4f2ee]/90 px-1 py-1 text-[7px] uppercase tracking-[0.08em] text-neutral-600">{localized.title}</span>
            </button>
          );
        })}
      </aside>
    </section>
  );
}
