import Link from 'next/link';

export function ContactBand({ label = 'Avvia un progetto' }: { label?: string }) {
  return (
    <section className="contact-band shell" data-reveal>
      <span>Richieste / Preventivi / Informazioni</span>
      <h2>Un problema da risolvere?</h2>
      <Link className="button-arrow magnetic" data-magnetic href="/contatti">
        <span>{label}</span><span aria-hidden="true">↗</span>
      </Link>
    </section>
  );
}
