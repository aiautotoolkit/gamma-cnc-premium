'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { services } from '@/data/services';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ServicesStory() {
  const section = useRef<HTMLElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      const images = gsap.utils.toArray<HTMLElement>('.services-visual__item');
      const steps = gsap.utils.toArray<HTMLElement>('.service-step');

      const activate = (index: number) => {
        images.forEach((image, imageIndex) => {
          gsap.to(image, {
            autoAlpha: imageIndex === index ? 1 : 0,
            clipPath: imageIndex === index ? 'inset(0%)' : 'inset(100% 0 0 0)',
            duration: .75,
            ease: 'power3.inOut',
            overwrite: true,
          });
        });
        steps.forEach((step, stepIndex) => step.classList.toggle('is-active', stepIndex === index));
      };

      steps.forEach((step, index) => {
        ScrollTrigger.create({
          trigger: step,
          start: 'top 46%',
          end: 'bottom 46%',
          onEnter: () => activate(index),
          onEnterBack: () => activate(index),
        });
      });
    });
    return () => media.revert();
  }, { scope: section });

  return (
    <section className="services-story" ref={section}>
      <div className="section-heading shell" data-reveal>
        <span className="kicker">02 / Lavorazioni</span>
        <h2>Il metallo prende<br />la forma richiesta.</h2>
        <Link href="/lavorazioni">Tutte le lavorazioni <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="services-story__layout shell">
        <div className="services-steps">
          {services.map((service) => (
            <article className="service-step" id={service.id} key={service.id}>
              <span className="service-step__index">{service.index}</span>
              <span className="service-step__eyebrow">{service.eyebrow}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link href={`/lavorazioni#${service.id}`}>Esplora <span aria-hidden="true">↗</span></Link>
              <div className="service-step__mobile-image" data-image-reveal>
                <Image src={service.image} alt={`Esempio di ${service.title.toLowerCase()} Gamma CNC`} fill sizes="(max-width: 900px) 100vw, 1px" />
              </div>
            </article>
          ))}
        </div>
        <div className="services-visual" aria-hidden="true">
          {services.map((service, index) => (
            <div className="services-visual__item" key={service.id} style={{ opacity: index === 0 ? 1 : 0 }}>
              <Image src={service.image} alt="" fill sizes="48vw" />
              <span>{service.index} / 03</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
