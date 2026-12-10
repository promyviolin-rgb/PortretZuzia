import type { Language } from '@/data/portfolio';
import { captionIn } from '@/data/portfolio';
import type { Photo } from '@/data/portfolio';

interface Props {
  photos: Photo[];
  photoLabel: string;
  language: Language;
  onOpen: (index: number) => void;
}

const aspect = (ratio: string) => ({ aspectRatio: ratio.replace(':', '/') });

export default function SeriesGallery({ photos, photoLabel, language, onOpen }: Props) {
  return (
    <div className="flex flex-col gap-16 md:gap-24">
      {photos.map((photo, index) => {
        const podpis = captionIn(language, photo);
        return (
          <figure key={photo.id} className={`animate-fade-up max-w-3xl ${index % 2 === 1 ? 'md:ml-auto' : ''}`}>
            <button
              onClick={() => onOpen(index)}
              className={`${photo.file ? 'block w-full' : 'placeholder-frame'} block w-full transition-opacity duration-500 hover:opacity-90`}
              style={aspect(photo.ratio)}
              aria-label={`${photoLabel} ${index + 1}: ${podpis || photoLabel}`}
            >
              {photo.file ? (
                <img
                  src={`${import.meta.env.BASE_URL}${photo.file}`}
                  alt={podpis || `${photoLabel} ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                  [ {photoLabel} {index + 1} — {photo.ratio} ]
                </span>
              )}
            </button>
            {podpis && (
              <figcaption className="mt-3 flex justify-between text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                <span>{podpis}</span>
                <span>{String(index + 1).padStart(2, '0')}</span>
              </figcaption>
            )}
          </figure>
        );
      })}
    </div>
  );
}
