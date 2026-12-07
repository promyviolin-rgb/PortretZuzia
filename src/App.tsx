import { useEffect, useState } from 'react';
import { series, links } from '@/data/portfolio';
import type { Series } from '@/data/portfolio';
import type { Language } from '@/data/i18n';
import Header from '@/components/Header';
import GalleryHome from '@/components/GalleryHome';
import FieldNotes from '@/components/FieldNotes';
import About from '@/components/About';
import Contact from '@/components/Contact';
import SeriesDetail from '@/components/SeriesDetail';

function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [openSeries, setOpenSeries] = useState<Series | null>(null);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const navigate = (section: string) => {
    setOpenSeries(null);
    requestAnimationFrame(() => {
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  return (
    <div className="min-h-screen">
      <Header language={language} onLanguageChange={setLanguage} />

      {openSeries ? (
        <SeriesDetail language={language} series={openSeries} onBack={() => setOpenSeries(null)} />
      ) : (
        <main>
          <GalleryHome language={language} seriesList={series} onNavigate={navigate} onOpen={setOpenSeries} />
          <FieldNotes language={language} />
          <About language={language} />
          <Contact language={language} />
        </main>
      )}
    </div>
  );
}

export default App;
