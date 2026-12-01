import type { Metadata } from 'next';
import { ContactForm } from '@/components/forms/ContactForm';
import { PageHero } from '@/components/shared/PageHero';
import { company } from '@/data/company';

export const metadata: Metadata = {
  title: 'Contatti',
  description: 'Contatta Gamma CNC S.R.L. a Reggio Emilia per informazioni, preventivi e richieste di assistenza.',
  alternates: { canonical: '/contatti' },
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        index="06"
        eyebrow="Contatti"
        title="Raccontaci il problema."
        lead="Siamo a disposizione per richieste di informazione, preventivi e assistenza."
      />
      <section className="contact-page shell">
        <aside className="contact-page__details" data-reveal>
          <span className="kicker">Recapiti / Orari</span>
          <div>
            <span>Indirizzo</span>
            <a href={company.addressUrl} target="_blank" rel="noreferrer">{company.address}</a>
          </div>
          <div>
            <span>Telefono</span>
            <a href={`tel:${company.phone}`}>{company.phoneDisplay}</a>
          </div>
          <div>
            <span>Email</span>
            <a href={`mailto:${company.directEmail}`}>{company.directEmail}</a>
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </div>
          <div>
            <span>Orari d’ufficio</span>
            {company.hours.map((line) => <p key={line}>{line}</p>)}
          </div>
          <a className="map-link" href={company.addressUrl} target="_blank" rel="noreferrer">
            <span>Via Norvegia<br />7–9 · Reggio Emilia</span>
            <strong>Apri la mappa ↗</strong>
          </a>
        </aside>
        <div className="contact-page__form" data-reveal>
          <div className="form-heading">
            <span>Modulo / 01</span>
            <h2>Richiedi informazioni</h2>
            <p>I campi contrassegnati con * sono obbligatori.</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
