import Image from 'next/image';
import Link from 'next/link';

export function HomeHero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Image
        className="hero__image"
        src="/images/machines/machine-01.jpg"
        alt="Centro di lavoro STAMA MC 531/S nel reparto Gamma CNC"
        fill
        priority
        sizes="100vw"
      />
      <div className="hero__shade" />
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__content shell">
        <div className="hero__eyebrow">
          <span>Reggio Emilia · Italia</span>
          <span className="hero__line" aria-hidden="true" />
          <span>Tornitura / Fresatura / Saldatura</span>
        </div>
        <h1 id="hero-title">
          <span>Precisione</span>
          <span className="hero__title-offset">in movimento.</span>
        </h1>
        <div className="hero__footer">
          <p>
            Soluzioni industriali, produzione e riparazione di componenti
            meccanici. Un servizio chiavi in mano, come promesso.
          </p>
          <Link className="circle-link magnetic" data-magnetic href="/lavorazioni" aria-label="Scopri le lavorazioni">
            <span>Scopri</span><span aria-hidden="true">↓</span>
          </Link>
        </div>
      </div>
      <div className="hero__rail" aria-hidden="true">
        <span>GAMMA / CNC</span>
        <span>VIA NORVEGIA / 7–9</span>
        <span>SCROLL 001</span>
      </div>
    </section>
  );
}
