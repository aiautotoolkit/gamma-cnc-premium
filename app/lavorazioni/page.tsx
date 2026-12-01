import type { Metadata } from 'next';
import Image from 'next/image';
import { ContactBand } from '@/components/shared/ContactBand';
import { PageHero } from '@/components/shared/PageHero';
import { services } from '@/data/services';

export const metadata: Metadata = {
  title: 'Lavorazioni',
  description: 'Tornitura CNC, fresatura CNC e saldatura TIG, MIG e MAG presso Gamma CNC a Reggio Emilia.',
  alternates: { canonical: '/lavorazioni' },
};

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        index="02"
        eyebrow="Lavorazioni"
        title="Il progetto incontra il metallo."
        lead="Tornitura, fresatura e saldatura: lavorazioni sviluppate su misura a partire dalle necessità del cliente."
        image="/images/services/gallery-04.jpg"
        imageAlt="Lavorazione meccanica Gamma CNC"
      />

      <div className="services-page shell">
        {services.map((service) => (
          <section className="service-detail" id={service.id} key={service.id}>
            <div className="service-detail__copy" data-reveal>
              <div className="service-detail__meta"><span>{service.index}</span><span>{service.eyebrow}</span></div>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
              <p>{service.detail}</p>
            </div>
            <div className="service-detail__lead" data-image-reveal>
              <Image src={service.image} alt={`Lavorazione di ${service.title.toLowerCase()} Gamma CNC`} fill sizes="(max-width: 900px) 100vw, 58vw" />
            </div>
            <div className="service-detail__gallery">
              {service.gallery.map((image, index) => (
                <div key={image} data-image-reveal>
                  <Image src={image} alt={`Dettaglio ${index + 1} della lavorazione ${service.title.toLowerCase()}`} fill sizes="(max-width: 700px) 100vw, 30vw" />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
      <ContactBand label="Richiedi informazioni" />
    </main>
  );
}
