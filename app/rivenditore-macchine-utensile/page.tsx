import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/shared/PageHero';
import { company } from '@/data/company';

export const metadata: Metadata = {
  title: 'Rivenditore macchine utensili',
  description: 'Mori Seiki ZL-15S nell’area rivendita macchine utensili di Gamma CNC.',
  alternates: { canonical: '/rivenditore-macchine-utensile' },
};

export default function ResalePage() {
  return (
    <main>
      <PageHero
        index="04"
        eyebrow="Rivenditore macchine utensili"
        title="Una macchina. Un contatto diretto."
        lead="L’area rivendita Gamma CNC presenta attualmente una Mori Seiki ZL-15S. Disponibilità e dettagli vengono forniti su richiesta."
      />
      <section className="resale-page shell">
        <div className="resale-page__image" data-image-reveal>
          <Image src="/images/resale/mori-seiki-zl-15s.jpg" alt="Mori Seiki ZL-15S nell’area Gamma CNC" fill priority sizes="(max-width: 900px) 100vw, 62vw" />
          <span>Immagine reale / Gamma CNC</span>
        </div>
        <div className="resale-page__copy" data-reveal>
          <span className="kicker">Scheda / 01</span>
          <h2>Mori Seiki<br />ZL-15S</h2>
          <div className="resale-page__rule"><span>Stato</span><strong>Informazioni su richiesta</strong></div>
          <p>Per verificare la disponibilità della macchina e ricevere informazioni, contatta direttamente Gamma CNC.</p>
          <div className="resale-page__actions">
            <Link className="button-arrow" href="/contatti"><span>Richiedi informazioni</span><span aria-hidden="true">↗</span></Link>
            <a className="text-link" href={`tel:${company.phone}`}>{company.phoneDisplay}</a>
          </div>
        </div>
      </section>
    </main>
  );
}
