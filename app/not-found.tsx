import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found__grid" aria-hidden="true" />
      <div className="shell">
        <span>404 / Fuori tolleranza</span>
        <h1>Questa pagina<br />non è in macchina.</h1>
        <p>Il percorso richiesto non esiste o è stato spostato.</p>
        <Link className="button-arrow" href="/"><span>Torna alla home</span><span aria-hidden="true">↗</span></Link>
      </div>
    </main>
  );
}
