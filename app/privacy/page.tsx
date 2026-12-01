import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/PageHero';
import { company } from '@/data/company';

export const metadata: Metadata = { title: 'Privacy policy', alternates: { canonical: '/privacy' }, robots: { index: true, follow: true } };

export default function PrivacyPage() {
  return (
    <main>
      <PageHero index="07" eyebrow="Privacy" title="Dati essenziali. Uso trasparente." lead="Informativa di base sul trattamento dei dati inviati attraverso il sito Gamma CNC." />
      <article className="legal-copy shell">
        <p className="legal-note">Questa informativa è una base operativa e deve essere verificata e approvata dal consulente legale della società prima della pubblicazione definitiva.</p>
        <section><h2>1. Titolare del trattamento</h2><p>Il titolare del trattamento è {company.name}, con sede in {company.address}. Per richieste relative ai dati personali: <a href={`mailto:${company.email}`}>{company.email}</a>.</p></section>
        <section><h2>2. Dati raccolti</h2><p>Il modulo può raccogliere nome, azienda, email, telefono, oggetto della richiesta e messaggio. I dati sono forniti volontariamente dall’utente.</p></section>
        <section><h2>3. Finalità e base del trattamento</h2><p>I dati vengono usati esclusivamente per rispondere a richieste di informazioni, preventivi, assistenza o candidature. Il trattamento si basa sulle misure precontrattuali richieste dall’interessato e, dove indicato, sul consenso.</p></section>
        <section><h2>4. Conservazione e destinatari</h2><p>I dati vengono conservati per il tempo necessario a gestire la richiesta e gli eventuali rapporti successivi. Possono essere trattati da fornitori tecnici strettamente necessari all’invio e all’hosting del sito.</p></section>
        <section><h2>5. Diritti</h2><p>L’interessato può richiedere accesso, rettifica, cancellazione, limitazione o opposizione al trattamento scrivendo all’indirizzo email indicato sopra, nei limiti previsti dalla normativa applicabile.</p></section>
        <section><h2>6. Cookie e strumenti di terze parti</h2><p>Il progetto non include analytics o cookie pubblicitari. Cloudflare Turnstile può essere attivato come protezione anti-spam e, se utilizzato, dovrà essere descritto nell’informativa definitiva.</p></section>
        <p className="legal-updated">Ultimo aggiornamento del modello: settembre 2026.</p>
      </article>
    </main>
  );
}
