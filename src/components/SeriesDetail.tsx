import { useEffect, useState } from 'react';
import type { Language } from '@/data/i18n';
import { copy, getSeriesText, categoryLabels } from '@/data/i18n';
import type { Series } from '@/data/portfolio';
import SeriesGallery from '@/components/SeriesGallery';
import Lightbox from '@/components/Lightbox';

interface Props {
  language: Language;
  series: Series;
  onBack: () => void;
}

export default function SeriesDetail({ language, series, onBack }: Props) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const text = copy[language].detail;
  const localized = getSeriesText(language, series);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="animate-fade-in mx-auto max-w-7xl px-6 pb-28 pt-10 sm:px-10">
      <button onClick={onBack} className="link-quiet link-quiet-active">{text.back}</button>

      <header className="mt-12 max-w-2xl">
        <p className="text-[10px] uppercase tracking-[0.18em] text-neutral-500">{categoryLabels[language][series.category]} — {localized.year}</p>
        <h2 className="font-display mt-3 text-4xl sm:text-5xl">{localized.title}</h2>
        <p className="mt-6 text-sm leading-relaxed text-neutral-600">{localized.note}</p>
      </header>

      <div className="hairline my-16 border-t" />
      <SeriesGallery photos={series.photos} photoLabel={text.photo} language={language} onOpen={setLightboxIndex} />

      {lightboxIndex !== null && (
        <Lightbox
          photos={series.photos}
          index={lightboxIndex}
          labels={text}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  );
}
