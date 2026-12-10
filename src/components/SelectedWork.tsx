import { useEffect, useRef } from 'react';
import type { Language } from '@/data/i18n';
import { categoryLabels, copy, getSeriesText } from '@/data/i18n';
import type { Series } from '@/data/portfolio';
import SeriesCard from '@/components/SeriesCard';

interface Props {
  language: Language;
  seriesList: Series[];
  onOpen: (series: Series) => void;
}

export default function SelectedWork({ language, seriesList, onOpen }: Props) {
  const ref = useRef<HTMLElement>(null);
  const text = copy[language];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100');
            entry.target.classList.remove('translate-y-4', 'opacity-0');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    const cards = ref.current?.querySelectorAll('button');
    cards?.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="work" ref={ref} className="mx-auto max-w-7xl px-6 pt-10 sm:px-10">
      <div className="hairline border-t pt-6">
        <h2 className="font-display text-2xl">{text.work.title}</h2>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-12">
        {seriesList.map((item) => {
          const localized = getSeriesText(language, item);
          return (
            <SeriesCard
              image={item.cover}
              key={item.id}
              title={localized.title}
              category={categoryLabels[language][item.category]}
              year={localized.year}
              openLabel={text.work.open}
              span={item.span}
              topOffset={item.topOffset}
              onOpen={() => onOpen(item)}
            />
          );
        })}
      </div>
    </section>
  );
}
