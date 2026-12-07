interface Props {
  photos: {
    id: string;
    caption: string;
    ratio: string;
    orientation: string;
  }[];
  photoLabel: string;
  onOpen: (index: number) => void;
}

const aspect = (ratio: string) => ({ aspectRatio: ratio.replace(':', '/') });

export default function SeriesGallery({ photos, photoLabel, onOpen }: Props) {
  return (
    <div className="flex flex-col gap-16 md:gap-24">
      {photos.map((photo, index) => (
        <figure key={photo.id} className={`animate-fade-up ${photo.orientation === 'landscape' ? 'max-w-3xl' : 'max-w-xl'} ${index % 2 === 1 ? 'md:ml-auto' : ''}`}>
          <button
            onClick={() => onOpen(index)}
            className="placeholder-frame block w-full transition-opacity duration-500 hover:opacity-90"
            style={aspect(photo.ratio)}
            aria-label={`${photoLabel} ${index + 1}: ${photo.caption}`}
          >
            <span className="text-[10px] uppercase tracking-[0.18em] text-neutral-500">[ {photoLabel} {index + 1} — {photo.ratio} ]</span>
          </button>
          <figcaption className="mt-3 flex justify-between text-[10px] uppercase tracking-[0.18em] text-neutral-500">
            <span>{photo.caption}</span>
            <span>{String(index + 1).padStart(2, '0')}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
