import { useState, type FormEvent } from 'react';
import type { Language } from '@/data/i18n';
import { copy } from '@/data/i18n';
import { links } from '@/data/portfolio';

interface Props {
  language: Language;
}

export default function Contact({ language }: Props) {
  const [sent, setSent] = useState(false);
  const text = copy[language].contact;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 pb-28 sm:px-10">
      <div className="hairline border-t" />
      <div className="grid gap-16 pt-16 md:grid-cols-2 md:gap-24">
        <div>
          <h2 className="font-display text-4xl sm:text-5xl">{text.title}</h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-neutral-600">{text.intro}</p>

          <div className="mt-12 space-y-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-neutral-500">{text.direct}</p>
              <a href={`mailto:${links.email}`} className="mt-1 inline-block text-sm text-neutral-900 underline-offset-4 transition-opacity hover:opacity-60 hover:underline">{links.email}</a>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-neutral-500">{text.studio}</p>
              <p className="mt-1 text-sm text-neutral-900">{links.location}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-neutral-500">{text.elsewhere}</p>
              <div className="mt-1 flex gap-5 text-sm text-neutral-900">
                <a href={links.instagram} target="_blank" rel="noreferrer" className="transition-opacity hover:opacity-60">Instagram</a>
                <a href={links.facebook} target="_blank" rel="noreferrer" className="transition-opacity hover:opacity-60">Facebook</a>
              </div>
            </div>
          </div>
        </div>

        <div className="md:pt-2">
          {sent ? (
            <div className="hairline border p-8">
              <p className="font-display text-2xl">{text.sentTitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">{text.sentBody}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label htmlFor="name" className="text-[10px] uppercase tracking-[0.18em] text-neutral-500">{text.name}</label>
                <input id="name" type="text" required className="mt-2 w-full border-b border-neutral-300 bg-transparent pb-2 text-sm outline-none transition-colors placeholder:text-neutral-400 focus:border-neutral-900" placeholder={text.namePlaceholder} />
              </div>
              <div>
                <label htmlFor="email" className="text-[10px] uppercase tracking-[0.18em] text-neutral-500">{text.email}</label>
                <input id="email" type="email" required className="mt-2 w-full border-b border-neutral-300 bg-transparent pb-2 text-sm outline-none transition-colors placeholder:text-neutral-400 focus:border-neutral-900" placeholder={text.emailPlaceholder} />
              </div>
              <div>
                <label htmlFor="type" className="text-[10px] uppercase tracking-[0.18em] text-neutral-500">{text.type}</label>
                <select id="type" className="mt-2 w-full appearance-none border-b border-neutral-300 bg-transparent pb-2 text-sm outline-none transition-colors focus:border-neutral-900">
                  {text.types.map((type) => <option key={type}>{type}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="message" className="text-[10px] uppercase tracking-[0.18em] text-neutral-500">{text.message}</label>
                <textarea id="message" rows={4} required className="mt-2 w-full resize-none border-b border-neutral-300 bg-transparent pb-2 text-sm outline-none transition-colors placeholder:text-neutral-400 focus:border-neutral-900" placeholder={text.messagePlaceholder} />
              </div>
              <button type="submit" className="border border-neutral-900 px-8 py-3 text-[10px] uppercase tracking-[0.18em] transition-colors duration-300 hover:bg-neutral-900 hover:text-[#f4f2ee]">{text.submit}</button>
            </form>
          )}
        </div>
      </div>

      <div className="hairline mt-24 flex flex-col gap-2 border-t pt-6 text-[10px] uppercase tracking-[0.18em] text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Zuzanna Specjal</p>
        <p className="flex gap-4">
          <a href={`${import.meta.env.BASE_URL}impressum.html`} className="hover:underline">Impressum</a>
          <a href={`${import.meta.env.BASE_URL}datenschutz.html`} className="hover:underline">Datenschutz</a>
        </p>
        <p>{text.footerNote}</p>
        <div className="flex gap-4 sm:hidden">
          <a href={links.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a href={links.facebook} target="_blank" rel="noreferrer">Facebook</a>
        </div>
      </div>
    </section>
  );
}
