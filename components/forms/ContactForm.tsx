'use client';

import Link from 'next/link';
import { SyntheticEvent, useEffect, useRef, useState } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';

type FormState = 'idle' | 'loading' | 'success' | 'error';

export function ContactForm({ defaultSubject = '' }: { defaultSubject?: string }) {
  const [state, setState] = useState<FormState>('idle');
  const [message, setMessage] = useState('');
  const [privacy, setPrivacy] = useState(false);
  const startedAt = useRef(0);
  const turnstileKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => { startedAt.current = Date.now(); }, []);

  async function onSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setState('loading');
    setMessage('');
    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.set('privacy', privacy ? 'true' : 'false');
    formData.set('startedAt', String(startedAt.current));

    try {
      const response = await fetch('/api/contact', { method: 'POST', body: formData });
      const result = await response.json() as { message?: string };
      if (!response.ok) throw new Error(result.message || 'Invio non riuscito.');
      setState('success');
      setMessage(result.message || 'Messaggio inviato. Ti risponderemo al più presto.');
      form.reset();
      setPrivacy(false);
      startedAt.current = Date.now();
    } catch (error) {
      setState('error');
      setMessage(error instanceof Error ? error.message : 'Si è verificato un errore. Riprova.');
    }
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        <label className="field">
          <span>Nome *</span>
          <input name="name" autoComplete="name" minLength={2} maxLength={100} required placeholder="Il tuo nome" />
        </label>
        <label className="field">
          <span>Azienda</span>
          <input name="company" autoComplete="organization" maxLength={120} placeholder="Nome azienda" />
        </label>
        <label className="field">
          <span>Email *</span>
          <input name="email" type="email" autoComplete="email" maxLength={160} required placeholder="nome@azienda.it" />
        </label>
        <label className="field">
          <span>Telefono</span>
          <input name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="+39" />
        </label>
        <label className="field field--wide" htmlFor="service">
          <span>Oggetto / Servizio *</span>
          <NativeSelect id="service" name="service" defaultValue={defaultSubject} required className="native-select-wide">
            <NativeSelectOption value="" disabled>Seleziona una voce</NativeSelectOption>
            <NativeSelectOption value="tornitura">Tornitura CNC</NativeSelectOption>
            <NativeSelectOption value="fresatura">Fresatura CNC</NativeSelectOption>
            <NativeSelectOption value="saldatura">Saldatura</NativeSelectOption>
            <NativeSelectOption value="rivendita">Mori Seiki ZL-15S / Rivendita</NativeSelectOption>
            <NativeSelectOption value="candidatura">Candidatura</NativeSelectOption>
            <NativeSelectOption value="generale">Richiesta generale</NativeSelectOption>
          </NativeSelect>
        </label>
        <label className="field field--wide">
          <span>Messaggio *</span>
          <textarea name="message" minLength={10} maxLength={4000} rows={6} required placeholder="Descrivi la tua richiesta o il progetto." />
        </label>
      </div>

      <label className="honeypot" aria-hidden="true">
        Sito web
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>

      {turnstileKey ? (
        <>
          <script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
          <div className="cf-turnstile" data-sitekey={turnstileKey} data-theme="dark" />
        </>
      ) : null}

      <div className="form-consent">
        <Checkbox
          id="privacy-consent"
          checked={privacy}
          onCheckedChange={(checked) => setPrivacy(Boolean(checked))}
          required
          aria-label="Consenso al trattamento dei dati"
        />
        <label htmlFor="privacy-consent">
          Ho letto la <Link href="/privacy">privacy policy</Link> e acconsento al trattamento dei dati per rispondere alla richiesta. *
        </label>
      </div>

      <div className="form-submit">
        <button type="submit" disabled={state === 'loading' || !privacy}>
          <span>{state === 'loading' ? 'Invio in corso' : 'Invia richiesta'}</span>
          <span aria-hidden="true">{state === 'loading' ? '···' : '↗'}</span>
        </button>
        <output className={`form-status form-status--${state}`} aria-live="polite">
          {message}
        </output>
      </div>
    </form>
  );
}
