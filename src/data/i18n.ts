import type { Category, Series } from '@/data/portfolio';

export type Language = 'en' | 'de' | 'pl';

export const languageLabels: Record<Language, string> = {
  en: 'EN',
  de: 'DE',
  pl: 'PL',
};

export interface SiteCopy {
  nav: {
    work: string;
    about: string;
    contact: string;
    notes: string;
    instagram: string;
    facebook: string;
  };
  hero: {
    eyebrow: string;
    statement: string;
    fixed: string;
    rotating: string[];
    descriptor: string;
    featured: string;
    indexLabel: string;
  };
  work: {
    title: string;
    open: string;
    photo: string;
    selected: string;
    browse: string;
    all: string;
  };
  about: {
    title: string;
    portrait: string;
    caption: string;
    paragraphs: string[];
    emailLink: string;
    recentWork: string;
  };
  contact: {
    title: string;
    intro: string;
    direct: string;
    studio: string;
    elsewhere: string;
    name: string;
    email: string;
    type: string;
    message: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    types: string[];
    submit: string;
    sentTitle: string;
    sentBody: string;
    footerNote: string;
  };
  notes: {
    title: string;
    intro: string;
    read: string;
    entries: { title: string; body: string; date: string; url: string }[];
  };
  detail: {
    back: string;
    photo: string;
    prev: string;
    next: string;
    close: string;
    keyboard: string;
  };
}

export const copy: Record<Language, SiteCopy> = {
  en: {
    nav: { work: 'Portfolio', about: 'About', contact: 'Contact', notes: 'Field Notes', instagram: 'Instagram', facebook: 'Facebook' },
    hero: {
      eyebrow: 'Zuzanna Specjal — Berlin',
      statement: 'Portraits shaped by music, attention and the space between people.',
      fixed: 'Portraits.',
      rotating: ['In the moment.', 'With attention.'],
      descriptor: 'Portraiture',
      featured: 'Featured portrait — replace with image',
      indexLabel: 'Selected work',
    },
    work: { title: 'Portfolio', open: 'Open series', photo: 'Photo', selected: 'Selected work', browse: 'Browse by', all: 'All work' },
    about: {
      title: 'About',
      portrait: 'Portrait of Zuzanna Specjal',
      caption: 'Portrait — name, year',
      paragraphs: [
        'I am a Polish photographer based in Berlin, specialising in portraiture, music and family photography. With a strong background in classical music, I hold a Master’s degree in violin performance from the University of Music, Drama and Media in Hannover — and I remain a dedicated violin teacher.',
        'Music and photography speak to me a very similar language of intuition, sensitivity, intimacy and passion. As a musician, I naturally relate and connect on a deeper level to the artists I photograph. My photography is based on the moment and the encounter — it comes from the joy of the exchange with other creative human beings. It is personal, imaginative, and captures the individual energy of my subjects.',
        'I have created album covers for individual musicians and ensembles for labels including Avi-music, Genuin, Prospero Classical and Ars Production. My photography has also been featured in various music publications. I am now expanding into fashion and editorial portrait photography. Being a mother, I also enjoy capturing the beauty and softness of carefree childhood moments.',
        'I am available for assignments and open to new collaborations. For rates, bookings and other enquiries, please send me an email — I look forward to hearing from you.',
      ],
      emailLink: 'Write to me',
      recentWork: 'Recent work ↗',
    },
    contact: {
      title: 'Commissions & Bookings',
      intro: 'Available for assignments and open to new collaborations — portraiture, music, family sessions and editorial work. For rates, bookings and other enquiries, please send me an email.',
      direct: 'Direct', studio: 'Studio', elsewhere: 'Elsewhere',
      name: 'Name', email: 'Email', type: 'Enquiry type', message: 'Message',
      namePlaceholder: 'Your name', emailPlaceholder: 'Your email',
      messagePlaceholder: 'Tell me a little about the project, the date, and the place.',
      types: ['Music / album cover session', 'Portrait sitting', 'Family photography', 'Fashion / editorial assignment', 'Other'],
      submit: 'Send enquiry', sentTitle: 'Thank you.',
      sentBody: 'Your note has been received — a reply will follow shortly.',
      footerNote: 'Portfolio — by appointment',
    },
    notes: {
      title: 'Field Notes',
      intro: 'A looser place for fragments, encounters and images that do not belong to a finished series.',
      read: 'See on Instagram ↗',
      entries: [
        { title: 'When class meets attitude', body: 'Usha Kapoor, violinist.', date: 'October 2025', url: 'https://www.instagram.com/p/DPyS5NoAtEu/' },
        { title: 'A balm for the soul', body: 'Violinist Liv Migdal.', date: 'October 2025', url: 'https://www.instagram.com/p/DPTewhGgvUw/' },
        { title: 'A different side of Emily', body: 'A portrait from a personal session.', date: 'January 2024', url: 'https://www.instagram.com/p/C11nzIaoYIE/' },
      ],
    },
    detail: { back: '← Back to Portfolio', photo: 'Photo', prev: '← Prev', next: 'Next →', close: 'Close — Esc', keyboard: 'Use arrow keys to navigate' },
  },
  de: {
    nav: { work: 'Portfolio', about: 'Über mich', contact: 'Kontakt', notes: 'Notizen', instagram: 'Instagram', facebook: 'Facebook' },
    hero: {
      eyebrow: 'Zuzanna Specjal — Berlin',
      statement: 'Porträts, geprägt von Musik, Aufmerksamkeit und dem Raum zwischen Menschen.',
      fixed: 'Porträts.',
      rotating: ['Im Augenblick.', 'Mit Aufmerksamkeit.'],
      descriptor: 'Porträtfotografie',
      featured: 'Ausgewähltes Porträt — Bild einsetzen',
      indexLabel: 'Ausgewählte Arbeiten',
    },
    work: { title: 'Portfolio', open: 'Serie öffnen', photo: 'Foto', selected: 'Ausgewählte Arbeiten', browse: 'Auswahl nach', all: 'Alle Arbeiten' },
    about: {
      title: 'Über mich', portrait: 'Porträt von Zuzanna Specjal', caption: 'Porträt — Name, Jahr',
      paragraphs: [
        'Ich bin eine polnische Fotografin mit Sitz in Berlin und spezialisiert auf Porträt-, Musik- und Familienfotografie. Mit einem starken Hintergrund in klassischer Musik habe ich einen Masterabschluss im Violinspiel an der Hochschule für Musik, Theater und Medien Hannover — und bin weiterhin leidenschaftliche Geigenlehrerin.',
        'Musik und Fotografie sprechen für mich eine sehr ähnliche Sprache: Intuition, Sensibilität, Intimität und Leidenschaft. Als Musikerin verbinde ich mich auf natürliche Weise mit den Künstlerinnen und Künstlern, die ich fotografiere. Meine Fotografie lebt vom Moment und von der Begegnung — von der Freude am Austausch mit anderen kreativen Menschen. Sie ist persönlich, imaginativ und fängt die individuelle Energie meiner Motive ein.',
        'Ich habe Albumcover für Musikerinnen, Musiker und Ensembles für Labels wie Avi-music, Genuin, Prospero Classical und Ars Production gestaltet. Meine Fotografien wurden außerdem in verschiedenen Musikpublikationen veröffentlicht. Zurzeit erweitere ich mein Portfolio um Mode- und redaktionelle Porträts. Als Mutter halte ich auch gerne die Schönheit und Sanftheit unbeschwerter Kindheitsmomente fest.',
        'Ich bin für Aufträge verfügbar und offen für neue Kooperationen. Für Preise, Buchungen und weitere Anfragen schreiben Sie mir gerne eine E-Mail.',
      ],
      emailLink: 'Schreiben Sie mir', recentWork: 'Aktuelle Arbeiten ↗',
    },
    contact: {
      title: 'Aufträge & Buchungen',
      intro: 'Ich bin für Aufträge verfügbar und offen für neue Kooperationen — Porträts, Musik, Familien- und redaktionelle Fotografie. Für Preise, Buchungen und weitere Anfragen schreiben Sie mir gerne eine E-Mail.',
      direct: 'Direkt', studio: 'Studio', elsewhere: 'Verbindungen',
      name: 'Name', email: 'E-Mail', type: 'Anfrage', message: 'Nachricht',
      namePlaceholder: 'Ihr Name', emailPlaceholder: 'Ihre E-Mail',
      messagePlaceholder: 'Erzählen Sie mir etwas über das Projekt, den Termin und den Ort.',
      types: ['Musik / Albumcover', 'Porträts', 'Familienfotografie', 'Mode / Editorial', 'Andere'],
      submit: 'Anfrage senden', sentTitle: 'Vielen Dank.', sentBody: 'Ihre Nachricht ist angekommen — ich melde mich bald bei Ihnen.', footerNote: 'Portfolio — nach Vereinbarung',
    },
    notes: {
      title: 'Notizen',
      intro: 'Ein freierer Ort für Fragmente, Begegnungen und Bilder, die noch keiner fertigen Serie angehören.',
      read: 'Auf Instagram ansehen ↗',
      entries: [
        { title: 'When class meets attitude', body: 'Usha Kapoor, Geigerin.', date: 'Oktober 2025', url: 'https://www.instagram.com/p/DPyS5NoAtEu/' },
        { title: 'A balm for the soul', body: 'Die Geigerin Liv Migdal.', date: 'Oktober 2025', url: 'https://www.instagram.com/p/DPTewhGgvUw/' },
        { title: 'Eine andere Seite von Emily', body: 'Ein Porträt aus einer persönlichen Session.', date: 'Januar 2024', url: 'https://www.instagram.com/p/C11nzIaoYIE/' },
      ],
    },
    detail: { back: '← Zurück zum Portfolio', photo: 'Foto', prev: '← Zurück', next: 'Weiter →', close: 'Schließen — Esc', keyboard: 'Mit den Pfeiltasten navigieren' },
  },
  pl: {
    nav: { work: 'Portfolio', about: 'O mnie', contact: 'Kontakt', notes: 'Notatki', instagram: 'Instagram', facebook: 'Facebook' },
    hero: {
      eyebrow: 'Zuzanna Specjal — Berlin',
      statement: 'Portrety kształtowane przez muzykę, uważność i przestrzeń pomiędzy ludźmi.',
      fixed: 'Portrety.',
      rotating: ['W tej chwili.', 'Z uważnością.'],
      descriptor: 'Portret',
      featured: 'Wybrany portret — miejsce na zdjęcie',
      indexLabel: 'Wybrane prace',
    },
    work: { title: 'Portfolio', open: 'Otwórz serię', photo: 'Zdjęcie', selected: 'Wybrane prace', browse: 'Wybierz kategorię', all: 'Wszystkie prace' },
    about: {
      title: 'O mnie', portrait: 'Portret Zuzanny Specjal', caption: 'Portret — imię, rok',
      paragraphs: [
        'Jestem polską fotografką mieszkającą w Berlinie. Specjalizuję się w fotografii portretowej, muzycznej i rodzinnej. Mam wykształcenie muzyczne — tytuł magistra w klasie skrzypiec na Hochschule für Musik, Theater und Medien w Hanowerze — i nadal pracuję jako nauczycielka skrzypiec.',
        'Muzyka i fotografia mówią do mnie bardzo podobnym językiem intuicji, wrażliwości, bliskości i pasji. Jako muzyczka naturalnie nawiązuję głębszą relację z artystami, których fotografuję. Moja fotografia opiera się na chwili i spotkaniu — wyrasta z radości wymiany z innymi twórczymi osobami. Jest osobista, wyobrażeniowa i stara się uchwycić indywidualną energię fotografowanych osób.',
        'Tworzyłam okładki płyt dla muzyków i zespołów dla wytwórni takich jak Avi-music, Genuin, Prospero Classical i Ars Production. Moje zdjęcia publikowano również w magazynach muzycznych. Obecnie rozwijam portfolio o fotografię modową i portret redakcyjny. Jako mama lubię też zatrzymywać piękno i miękkość beztroskich chwil dzieciństwa.',
        'Jestem otwarta na zlecenia i nowe współprace. W sprawie wycen, rezerwacji i innych pytań proszę o kontakt mailowy.',
      ],
      emailLink: 'Napisz do mnie', recentWork: 'Najnowsze prace ↗',
    },
    contact: {
      title: 'Zlecenia i rezerwacje',
      intro: 'Przyjmuję zlecenia i jestem otwarta na nowe współprace — portrety, muzykę, sesje rodzinne i fotografię redakcyjną. W sprawie wycen, rezerwacji i innych pytań proszę o kontakt mailowy.',
      direct: 'Bezpośrednio', studio: 'Studio', elsewhere: 'W sieci',
      name: 'Imię i nazwisko', email: 'E-mail', type: 'Rodzaj zapytania', message: 'Wiadomość',
      namePlaceholder: 'Twoje imię i nazwisko', emailPlaceholder: 'Twój e-mail',
      messagePlaceholder: 'Napisz kilka słów o projekcie, terminie i miejscu.',
      types: ['Muzyka / okładka płyty', 'Sesja portretowa', 'Fotografia rodzinna', 'Moda / editorial', 'Inne'],
      submit: 'Wyślij zapytanie', sentTitle: 'Dziękuję.', sentBody: 'Wiadomość dotarła — wkrótce odpowiem.', footerNote: 'Portfolio — po umówieniu',
    },
    notes: {
      title: 'Notatki',
      intro: 'Swobodniejsze miejsce na fragmenty, spotkania i obrazy, które nie należą jeszcze do zamkniętej serii.',
      read: 'Zobacz na Instagramie ↗',
      entries: [
        { title: 'When class meets attitude', body: 'Skrzypaczka Usha Kapoor.', date: 'Październik 2025', url: 'https://www.instagram.com/p/DPyS5NoAtEu/' },
        { title: 'A balm for the soul', body: 'Skrzypaczka Liv Migdal.', date: 'Październik 2025', url: 'https://www.instagram.com/p/DPTewhGgvUw/' },
        { title: 'Inna strona Emily', body: 'Portret z osobistej sesji.', date: 'Styczeń 2024', url: 'https://www.instagram.com/p/C11nzIaoYIE/' },
      ],
    },
    detail: { back: '← Wróć do portfolio', photo: 'Zdjęcie', prev: '← Wstecz', next: 'Dalej →', close: 'Zamknij — Esc', keyboard: 'Użyj strzałek, aby nawigować' },
  },
};

export const categoryLabels: Record<Language, Record<Category, string>> = {
  en: { Music: 'Music', Portraiture: 'Portraiture', Family: 'Family', Editorial: 'Editorial' },
  de: { Music: 'Musik', Portraiture: 'Porträt', Family: 'Familie', Editorial: 'Editorial' },
  pl: { Music: 'Muzyka', Portraiture: 'Portret', Family: 'Rodzina', Editorial: 'Editorial' },
};

export const localizedSeries: Record<Language, Record<string, Pick<Series, 'title' | 'note' | 'year'>>> = {
  en: {
    'album-covers': { title: 'Album Covers', year: 'Selected works', note: 'Cover art created for individual musicians and ensembles — released by labels including Avi-music, Genuin, Prospero Classical and Ars Production.' },
    musicians: { title: 'Musicians', year: 'Ongoing', note: 'Portraits of the artists I photograph. As a trained violinist, I relate to the people in front of my lens through a shared language of intuition, sensitivity and discipline.' },
    encounters: { title: 'Encounters', year: 'Ongoing', note: 'Photography based on the moment and the encounter — personal, imaginative, and attentive to the individual energy of each subject.' },
    childhood: { title: 'Carefree Hours', year: 'Ongoing', note: 'The beauty and softness of carefree childhood moments — the small, unrepeatable gestures of growing up.' },
    editorial: { title: 'Editorial & Fashion', year: 'New direction', note: 'A newer branch of my portfolio — editorial and fashion portraiture, extending the intimacy of music photography into the studio and magazine page.' },
    chamber: { title: 'Chamber', year: 'Ongoing', note: 'Ensembles photographed at work — rehearsals, sessions and the quiet geometry of people listening to each other.' },
  },
  de: {
    'album-covers': { title: 'Albumcover', year: 'Ausgewählte Arbeiten', note: 'Covergestaltung für Musikerinnen, Musiker und Ensembles — veröffentlicht bei Labels wie Avi-music, Genuin, Prospero Classical und Ars Production.' },
    musicians: { title: 'Musiker', year: 'Laufend', note: 'Porträts von Künstlerinnen und Künstlern. Als ausgebildete Geigerin verbinde ich mich mit den Menschen vor meiner Kamera über Intuition, Sensibilität und Disziplin.' },
    encounters: { title: 'Begegnungen', year: 'Laufend', note: 'Fotografie aus dem Moment und der Begegnung — persönlich, imaginativ und aufmerksam für die individuelle Energie jedes Motivs.' },
    childhood: { title: 'Unbeschwerte Stunden', year: 'Laufend', note: 'Die Schönheit und Sanftheit unbeschwerter Kindheitsmomente — die kleinen, unwiederholbaren Gesten des Aufwachsens.' },
    editorial: { title: 'Editorial & Mode', year: 'Neue Richtung', note: 'Ein neuer Zweig meines Portfolios — redaktionelle und modische Porträts, die die Intimität der Musikfotografie in Studio und Magazin tragen.' },
    chamber: { title: 'Kammermusik', year: 'Laufend', note: 'Ensembles bei der Arbeit — Proben, Sessions und die stille Geometrie von Menschen, die einander zuhören.' },
  },
  pl: {
    'album-covers': { title: 'Okładki płyt', year: 'Wybrane prace', note: 'Okładki tworzone dla muzyków i zespołów — wydawane przez wytwórnie takie jak Avi-music, Genuin, Prospero Classical i Ars Production.' },
    musicians: { title: 'Muzycy', year: 'Ongoing', note: 'Portrety artystów, których fotografuję. Jako skrzypaczka łączę się z osobami przed obiektywem poprzez wspólny język intuicji, wrażliwości i dyscypliny.' },
    encounters: { title: 'Spotkania', year: 'Ongoing', note: 'Fotografia oparta na chwili i spotkaniu — osobista, wyobrażeniowa i uważna na indywidualną energię każdej osoby.' },
    childhood: { title: 'Beztroskie chwile', year: 'Ongoing', note: 'Piękno i miękkość beztroskich chwil dzieciństwa — małe, niepowtarzalne gesty dorastania.' },
    editorial: { title: 'Editorial i moda', year: 'Nowy kierunek', note: 'Nowsza część mojego portfolio — portret modowy i redakcyjny, który przenosi bliskość fotografii muzycznej do studia i magazynu.' },
    chamber: { title: 'Kameralnie', year: 'Ongoing', note: 'Zespoły przy pracy — próby, sesje i cicha geometria osób, które się wzajemnie słuchają.' },
  },
};

export function getSeriesText(language: Language, item: Series) {
  return localizedSeries[language][item.id] ?? item;
}
