import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ContactBand } from '@/components/shared/ContactBand';
import { PageHero } from '@/components/shared/PageHero';
import { company } from '@/data/company';

export const metadata: Metadata = {
  title: 'Azienda',
  description: 'Gamma CNC S.R.L.: produzione, progettazione e riparazione di componenti meccanici a Reggio Emilia.',
  alternates: { canonical: '/azienda' },
};

export default function CompanyPage() {
  return (
    <main>
      <PageHero
        index="01"
        eyebrow="Azienda"
        title="Soluzioni industriali. Responsabilità concreta."
        lead={company.mission}
        image="/images/machines/machine-01.jpg"
        imageAlt="Reparto Gamma CNC con centro di lavoro STAMA"
      />

      <section className="editorial-intro shell">
        <span className="kicker">Missione / Metodo</span>
        <h2 data-reveal>Trasformare un’esigenza in un componente, una riparazione, una soluzione.</h2>
        <div className="editorial-intro__copy" data-reveal>
          <p>Gamma CNC è un’azienda italiana specializzata nella tornitura e nella fresatura CNC.</p>
          <p>{company.commitment}</p>
          <p>Velocità e agilità guidano il lavoro: qualità, budget e scadenze sono parte della promessa fatta al cliente.</p>
        </div>
      </section>

      <section className="split-feature shell">
        <div className="split-feature__image" data-image-reveal>
          <Image src="/images/services/gallery-01.jpg" alt="Componente meccanico lavorato da Gamma CNC" fill sizes="(max-width: 900px) 100vw, 55vw" />
        </div>
        <div className="split-feature__copy" data-reveal>
          <span className="kicker">Come promesso.</span>
          <h2>Un servizio chiavi in mano.</h2>
          <p>Ogni progetto nasce dall’ascolto del problema e dalla ricerca di una risposta utile alle attrezzature e alla produttività del cliente.</p>
          <ul>
            <li><span>01</span> Progettazione</li>
            <li><span>02</span> Produzione</li>
            <li><span>03</span> Riparazione</li>
          </ul>
          <Link className="text-link" href="/lavorazioni">Scopri le lavorazioni <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="statement shell" data-reveal>
        <span>GAMMA CNC / REGGIO EMILIA</span>
        <p>Supportare il cliente nella ricerca di soluzioni che migliorino attrezzature e produttività, qualunque sia il campo di attività.</p>
      </section>

      <ContactBand />
    </main>
  );
}
