interface Props {
  title: string;
  category: string;
  year: string;
  openLabel: string;
  span: number;
  topOffset?: 'none' | 'sm' | 'lg';
  image?: string;
  onOpen: () => void;
}

export default function SeriesCard({ title, category, year, openLabel, span, topOffset = 'none', image, onOpen }: Props) {
  const offsetClass = topOffset === 'lg' ? 'lg:mt-32' : topOffset === 'sm' ? 'lg:mt-14' : 'lg:mt-0';

  return (
    <button
      onClick={onOpen}
      aria-label={`${openLabel}: ${title}`}
      className={`group animate-fade-up col-span-1 text-left md:col-span-6 lg:col-span-${span} ${offsetClass}`}
    >
      {image ? (
        <div className="aspect-[4/3] overflow-hidden transition-all duration-700 ease-out group-hover:scale-[1.015]">
          <img
            src={`${import.meta.env.BASE_URL}${image}`}
            alt={title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      ) : (
        <div className="placeholder-frame aspect-[4/3] transition-all duration-700 ease-out group-hover:scale-[1.015]">
          <span className="text-[10px] uppercase tracking-[0.18em] text-neutral-500 transition-colors duration-500 group-hover:text-neutral-800">
            [ Cover photo — {title} ]
          </span>
        </div>
      )}
      <div className="mt-4 flex items-baseline justify-between">
        <h3 className="font-display text-xl transition-opacity duration-300 group-hover:opacity-60">{title}</h3>
        <p className="text-[10px] uppercase tracking-[0.18em] text-neutral-500">{year}</p>
      </div>
      <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-neutral-500">{category}</p>
    </button>
  );
}
