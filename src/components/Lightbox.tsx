import { useEffect, useRef } from 'react';
import type { Photo } from '@/data/portfolio';

interface Labels {
  close: string;
  prev: string;
  next: string;
  keyboard: string;
}

interface Props {
  photos: Photo[];
  index: number;
  labels: Labels;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({ photos, index, labels, onClose, onNavigate }: Props) {
  const activeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNavigate((index + 1) % photos.length);
      if (event.key === 'ArrowLeft') onNavigate((index - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [index, photos.length, onClose, onNavigate]);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [index]);

  const photo = photos[index];
  if (!photo) return null;

  return (
    <div className="animate-fade-in fixed inset-0 z-50 bg-[#111010] text-[#f4f2ee]">
      <div className="flex items-center justify-between px-6 py-5 sm:px-10">
        <p className="text-[10px] uppercase tracking-[0.18em] text-neutral-400">{String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}</p>
        <button onClick={onClose} className="text-[10px] uppercase tracking-[0.18em] text-neutral-400 transition-colors hover:text-white">{labels.close}</button>
      </div>

      <div className="flex h-[calc(100vh-118px)] items-center justify-center px-4 sm:px-16">
        <div ref={activeRef} className="flex h-full w-full items-center justify-center" onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
          <div className="relative flex max-h-full items-center justify-center border border-white/10" style={{ aspectRatio: photo.ratio.replace(':', '/'), maxWidth: '100%', maxHeight: '100%' }}>
            <div className="placeholder-frame h-full w-full bg-white/[0.04]" />
            <span className="pointer-events-none absolute px-6 text-center text-[10px] uppercase tracking-[0.18em] text-neutral-500">{photo.caption}</span>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-6 py-5 sm:px-10">
        <button onClick={() => onNavigate((index - 1 + photos.length) % photos.length)} className="text-[10px] uppercase tracking-[0.18em] text-neutral-400 transition-colors hover:text-white">{labels.prev}</button>
        <p className="hidden text-[10px] uppercase tracking-[0.18em] text-neutral-600 sm:block">{labels.keyboard}</p>
        <button onClick={() => onNavigate((index + 1) % photos.length)} className="text-[10px] uppercase tracking-[0.18em] text-neutral-400 transition-colors hover:text-white">{labels.next}</button>
      </div>
    </div>
  );
}
