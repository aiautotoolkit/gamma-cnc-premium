import Link from 'next/link';
import { company, navigation } from '@/data/company';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top shell">
        <p className="kicker">07 / Contatto</p>
        <Link className="footer-callout" href="/contatti">
          <span>Parliamo del</span>
          <span>prossimo progetto.</span>
          <span className="footer-callout__arrow" aria-hidden="true">↗</span>
        </Link>
      </div>
      <div className="site-footer__details shell">
        <div>
          <strong>{company.name}</strong>
          <a href={company.addressUrl} target="_blank" rel="noreferrer">{company.address}</a>
        </div>
        <div>
          <a href={`tel:${company.phone}`}>{company.phoneDisplay}</a>
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <a href={`mailto:${company.directEmail}`}>{company.directEmail}</a>
        </div>
        <nav aria-label="Navigazione piè di pagina">
          {navigation.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
        </nav>
      </div>
      <div className="site-footer__bottom shell">
        <span>© {new Date().getFullYear()} {company.shortName}</span>
        <span>Reggio Emilia · Italia</span>
        <Link href="/privacy">Privacy policy</Link>
      </div>
    </footer>
  );
}
