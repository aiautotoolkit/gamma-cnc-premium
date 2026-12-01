import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/shared/PageHero';
import { company } from '@/data/company';

export const metadata: Metadata = {
  title: 'Lavora con noi',
  description: 'Invia la tua candidatura a Gamma CNC se hai competenze nella torneria di precisione e nelle macchine CNC.',
  alternates: { canonical: '/lavora-con-noi' },
};

export default function CareersPage() {
  const subject = encodeURIComponent('Candidatura — Gamma CNC');
  return (
    <main>
      <PageHero
        index="05"
        eyebrow="Lavora con noi"
        title="Tecnica. Metodo. Attenzione."
        lead="Gamma CNC invita chi possiede competenze nella torneria di precisione a presentare la propria candidatura."
        image="/images/machines/machine-05.jpg"
        imageAlt="Dettaglio del reparto macchine Gamma CNC"
      />
      <section className="careers-page shell">
        <div className="careers-page__intro" data-reveal>
          <span className="kicker">Candidature</span>
          <h2>Porta la tua esperienza nel reparto.</h2>
        </div>
        <div className="careers-page__copy" data-reveal>
          <p>Cerchiamo persone con una solida base tecnica, capacità di problem solving e attenzione ai dettagli.</p>
          <p>Esperienza nel settore e familiarità con le macchine CNC sono considerate un vantaggio.</p>
          <p>Invia una breve presentazione e allega il tuo curriculum via email.</p>
          <a className="button-arrow" href={`mailto:${company.directEmail}?subject=${subject}`}>
            <span>Invia il curriculum</span><span aria-hidden="true">↗</span>
          </a>
          <Link className="text-link" href="/contatti">Oppure usa il modulo contatti</Link>
        </div>
      </section>
    </main>
  );
}
