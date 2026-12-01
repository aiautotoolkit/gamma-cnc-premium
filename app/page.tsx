import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ContactBand } from '@/components/shared/ContactBand';
import { HomeHero } from '@/components/sections/HomeHero';
import { MachineRail } from '@/components/sections/MachineRail';
import { ServicesStory } from '@/components/sections/ServicesStory';
import { company } from '@/data/company';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <main>
      <HomeHero />

      <section className="manifesto shell">
        <div className="manifesto__meta">
          <span className="kicker">01 / Gamma CNC</span>
          <span>Reggio Emilia · IT</span>
        </div>
        <div className="manifesto__body" data-reveal>
          <h2>Idee ingegnose.<br />Risposte concrete.</h2>
          <div>
            <p>{company.mission}</p>
            <p>{company.commitment}</p>
            <Link href="/azienda">Conosci Gamma CNC <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <ServicesStory />
      <MachineRail />

      <section className="resale-feature shell">
        <div className="resale-feature__image" data-image-reveal>
          <Image src="/images/resale/mori-seiki-zl-15s.jpg" alt="Tornio Mori Seiki ZL-15S" fill sizes="(max-width: 900px) 100vw, 60vw" />
          <span>Disponibilità pubblicata / Contatto diretto</span>
        </div>
        <div className="resale-feature__copy" data-reveal>
          <span className="kicker">04 / Rivenditore</span>
          <h2>Mori Seiki<br />ZL-15S</h2>
          <p>Macchina utensile presente nell’area rivendita Gamma CNC. Informazioni e disponibilità su richiesta diretta.</p>
          <Link className="text-link" href="/rivenditore-macchine-utensile">Scheda macchina <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="careers-teaser shell" data-reveal>
        <span className="kicker">05 / Persone</span>
        <div>
          <h2>Competenza tecnica.<br />Attenzione ai dettagli.</h2>
          <p>Hai esperienza nella torneria di precisione e familiarità con le macchine CNC?</p>
        </div>
        <Link className="button-arrow magnetic" data-magnetic href="/lavora-con-noi"><span>Lavora con noi</span><span aria-hidden="true">↗</span></Link>
      </section>

      <ContactBand />
    </main>
  );
}
