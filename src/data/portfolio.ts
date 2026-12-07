export type Orientation = 'portrait' | 'landscape' | 'square';

export interface Photo {
  id: string;
  caption: string;
  orientation: Orientation;
  /** e.g. "3:4" */
  ratio: string;
}

export type Category = 'Music' | 'Portraiture' | 'Family' | 'Editorial';

export interface Series {
  id: string;
  title: string;
  category: Category;
  year: string;
  note: string;
  /** width fraction of the row on desktop, within a 12-col grid */
  span: 5 | 6 | 7;
  topOffset?: 'none' | 'sm' | 'lg';
  photos: Photo[];
}

/** PLACEHOLDER DATA — replace photo captions with real image references and notes with final copy. */
export const series: Series[] = [
  {
    id: 'album-covers',
    title: 'Album Covers',
    category: 'Music',
    year: 'Selected works',
    note: 'Cover art created for individual musicians and ensembles — released by labels including Avi-music, Genuin, Prospero Classical and Ars Production. [Replace with selected covers and credits.]',
    span: 7,
    photos: [
      { id: 'ac-1', caption: '[Album cover — artist, label, year]', orientation: 'square', ratio: '1:1' },
      { id: 'ac-2', caption: '[Album cover — artist, label, year]', orientation: 'portrait', ratio: '4:5' },
      { id: 'ac-3', caption: '[Album cover — artist, label, year]', orientation: 'square', ratio: '1:1' },
    ],
  },
  {
    id: 'musicians',
    title: 'Musicians',
    category: 'Portraiture',
    year: 'Ongoing',
    note: 'Portraits of the artists I photograph. As a trained violinist, I relate to the people in front of my lens through a shared language — intuition, sensitivity and the discipline of a life in music. [Replace with real portrait captions.]',
    span: 5,
    topOffset: 'lg',
    photos: [
      { id: 'mu-1', caption: '[Portrait — musician, instrument, year]', orientation: 'portrait', ratio: '3:4' },
      { id: 'mu-2', caption: '[Portrait — musician, instrument, year]', orientation: 'landscape', ratio: '3:2' },
    ],
  },
  {
    id: 'encounters',
    title: 'Encounters',
    category: 'Portraiture',
    year: 'Ongoing',
    note: 'My photography is based on the moment and the encounter — it comes from the joy of exchange with other creative human beings. Personal, imaginative, capturing the individual energy of each subject. [Replace with real portrait captions.]',
    span: 5,
    topOffset: 'sm',
    photos: [
      { id: 'en-1', caption: '[Portrait — name, year]', orientation: 'landscape', ratio: '3:2' },
      { id: 'en-2', caption: '[Portrait — name, year]', orientation: 'portrait', ratio: '2:3' },
    ],
  },
  {
    id: 'childhood',
    title: 'Carefree Hours',
    category: 'Family',
    year: 'Ongoing',
    note: 'Being a mother, I love capturing the beauty and softness of carefree childhood moments — the small, unrepeatable gestures of growing up. [Replace with real family session captions.]',
    span: 6,
    photos: [
      { id: 'ch-1', caption: '[Family session — season, year]', orientation: 'portrait', ratio: '4:5' },
      { id: 'ch-2', caption: '[Family session — season, year]', orientation: 'landscape', ratio: '3:2' },
      { id: 'ch-3', caption: '[Family session — season, year]', orientation: 'portrait', ratio: '3:4' },
    ],
  },
  {
    id: 'editorial',
    title: 'Editorial & Fashion',
    category: 'Editorial',
    year: 'New direction',
    note: 'A newer branch of my portfolio — editorial and fashion portraiture, extending the intimacy of my music photography into the studio and the magazine page. My photography has appeared in various music publications. [Replace with published features.]',
    span: 6,
    topOffset: 'sm',
    photos: [
      { id: 'ed-1', caption: '[Editorial — publication, year]', orientation: 'landscape', ratio: '3:2' },
      { id: 'ed-2', caption: '[Editorial — publication, year]', orientation: 'portrait', ratio: '2:3' },
      { id: 'ed-3', caption: '[Editorial — publication, year]', orientation: 'landscape', ratio: '4:3' },
    ],
  },
  {
    id: 'chamber',
    title: 'Chamber',
    category: 'Music',
    year: 'Ongoing',
    note: 'Ensembles photographed at work — rehearsals, sessions and the quiet geometry of people listening to each other. [Replace with real session captions.]',
    span: 5,
    topOffset: 'lg',
    photos: [
      { id: 'cb-1', caption: '[Ensemble — name, year]', orientation: 'portrait', ratio: '2:3' },
      { id: 'cb-2', caption: '[Ensemble — name, year]', orientation: 'landscape', ratio: '16:9' },
    ],
  },
];

export const links = {
  instagram: 'https://instagram.com/',
  facebook: 'https://facebook.com/',
  email: 'info@zuzannaspecjal.com',
  location: 'Berlin, Germany — working internationally',
};
