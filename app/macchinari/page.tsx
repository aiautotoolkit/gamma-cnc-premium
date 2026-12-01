import type { Metadata } from 'next';
import Image from 'next/image';
import { ContactBand } from '@/components/shared/ContactBand';
import { PageHero } from '@/components/shared/PageHero';
import { machines } from '@/data/machines';

export const metadata: Metadata = {
  title: 'Macchinari',
  description: 'Il parco macchine Gamma CNC: torni CNC, centri di lavoro verticali, preset e segatrici.',
  alternates: { canonical: '/macchinari' },
};

export default function MachinesPage() {
  return (
    <main>
      <PageHero
        index="03"
        eyebrow="Parco macchine"
        title="Ogni asse. Sotto controllo."
        lead="L’inventario dei macchinari pubblicato da Gamma CNC, organizzato per tipologia e configurazione disponibile."
        image="/images/machines/machine-04.jpg"
        imageAlt="Centro di lavoro HAAS VF2 nel reparto Gamma CNC"
      />
      <section className="inventory shell">
        <div className="inventory__header" data-reveal>
          <span className="kicker">Inventario / 10 tipologie</span>
          <p>Le specifiche riportate corrispondono alle informazioni pubblicate da Gamma CNC.</p>
        </div>
        <div className="inventory-grid">
          {machines.map((machine) => (
            <article className="inventory-card" key={machine.name} data-cursor="VIEW" data-reveal>
              <div className="inventory-card__image">
                <Image src={machine.image} alt="Immagine del parco macchine Gamma CNC" fill sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 34vw" />
              </div>
              <div className="inventory-card__meta">
                <span>{machine.index}</span><span>{machine.category}</span><span>{machine.quantity > 1 ? `${machine.quantity} unità` : '1 unità'}</span>
              </div>
              <h2>{machine.name}</h2>
              <div className="inventory-card__spec">
                <span>{machine.axes ?? 'Configurazione pubblicata'}</span>
                {machine.detail ? <span>{machine.detail}</span> : null}
              </div>
            </article>
          ))}
        </div>
      </section>
      <ContactBand label="Parla con Gamma CNC" />
    </main>
  );
}
