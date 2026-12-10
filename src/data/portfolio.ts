/**
 * ŹRÓDŁO DANYCH: ./content.json
 *
 * Ten plik tylko czyta dane i nadaje im typy. Treść (kategorie, zdjęcia, podpisy)
 * edytuje się w content.json — nie tutaj.
 */
import raw from './content.json';

export type Language = 'en' | 'de' | 'pl';

export type Category = 'CDCovers' | 'Personal' | 'Press' | 'Video' | 'Studio';

export const CATEGORY_ORDER: Category[] = ['CDCovers', 'Personal', 'Press', 'Video', 'Studio'];

export interface MultiText {
  en: string;
  de: string;
  pl: string;
}

export interface Photo {
  id: string;
  /** Ścieżka względna do katalogu public, np. "photos/personal/01.jpg". Puste = placeholder. */
  file: string;
  ratio: string;
  /** Angielski podpis — dla zgodności ze starszymi komponentami. */
  caption: string;
  captions: MultiText;
}

export interface Series {
  id: string;
  title: string;
  category: Category;
  year: string;
  note: string;
  span: 5 | 6 | 7;
  topOffset?: 'none' | 'sm' | 'lg';
  photos: Photo[];
  /** Zdjęcie okładki kategorii (opcjonalne). */
  cover: string;
  /** Teksty we wszystkich językach — z content.json. */
  texts: Record<Language, { title: string; year: string; note: string }>;
}

interface RawPhoto {
  file?: string;
  ratio?: string;
  caption?: Partial<MultiText>;
}

interface RawSeries {
  id: string;
  category: string;
  cover?: string;
  span?: number;
  topOffset?: string;
  text?: Partial<Record<Language, { title?: string; year?: string; note?: string }>>;
  photos?: RawPhoto[];
}

interface RawContent {
  site?: {
    email?: string;
    instagram?: string;
    facebook?: string;
    location?: Partial<MultiText>;
  };
  series?: RawSeries[];
}

const content = raw as unknown as RawContent;

export const links = {
  instagram: content.site?.instagram ?? '',
  facebook: content.site?.facebook ?? '',
  email: content.site?.email ?? '',
  location: 'Berlin, Germany — working internationally',
};

export const siteLocation: MultiText = {
  en: content.site?.location?.en ?? links.location,
  de: content.site?.location?.de ?? 'Berlin, Deutschland',
  pl: content.site?.location?.pl ?? 'Berlin, Niemcy',
};

function pickSpan(value: number | undefined): 5 | 6 | 7 {
  if (value === 5 || value === 6 || value === 7) return value;
  return 6;
}

function pickOffset(value: string | undefined): 'none' | 'sm' | 'lg' {
  if (value === 'sm' || value === 'lg') return value;
  return 'none';
}

function pickCategory(value: string): Category {
  const found = CATEGORY_ORDER.find((c) => c.toLowerCase() === String(value).toLowerCase());
  return found ?? 'Personal';
}

/** Wszystkie serie w kolejności z content.json. */
export const series: Series[] = (content.series ?? []).map((item, index) => {
  const en = item.text?.en ?? {};
  return {
    id: item.id || `series-${index + 1}`,
    title: en.title || 'Untitled',
    category: pickCategory(item.category),
    year: en.year || '',
    note: en.note || '',
    span: pickSpan(item.span),
    topOffset: pickOffset(item.topOffset),
    cover: item.cover ?? '',
    texts: {
      en: { title: item.text?.en?.title || en.title || 'Untitled', year: item.text?.en?.year || '', note: item.text?.en?.note || '' },
      de: { title: item.text?.de?.title || item.text?.en?.title || 'Untitled', year: item.text?.de?.year || '', note: item.text?.de?.note || '' },
      pl: { title: item.text?.pl?.title || item.text?.en?.title || 'Untitled', year: item.text?.pl?.year || '', note: item.text?.pl?.note || '' },
    },
    photos: (item.photos ?? []).map((photo, photoIndex) => {
      const captions: MultiText = {
        en: photo.caption?.en ?? '',
        de: photo.caption?.de ?? photo.caption?.en ?? '',
        pl: photo.caption?.pl ?? photo.caption?.en ?? '',
      };
      return {
        id: `${item.id || index}-${photoIndex + 1}`,
        file: photo.file ?? '',
        ratio: photo.ratio || '4:5',
        caption: captions.en,
        captions,
      };
    }),
  };
});

/** Tekst serii (tytuł, rok, opis) w wybranym języku. */
export function seriesText(language: Language, item: Series) {
  return item.texts[language] || item.texts.en;
}

/** Podpis zdjęcia w wybranym języku. */
export function captionIn(language: Language, photo: Photo): string {
  return photo.captions[language] || photo.caption || '';
}
