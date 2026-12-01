'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { machines } from '@/data/machines';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function MachineRail() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      if (!track.current) return;
      const distance = () => Math.max(0, track.current!.scrollWidth - window.innerWidth + 72);
      gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: () => `+=${distance() + window.innerHeight * .75}`,
          scrub: .8,
          pin: true,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      const cards = gsap.utils.toArray<HTMLElement>('.machine-card');
      const cleanups = cards.map((card) => {
        const image = card.querySelector<HTMLElement>('.machine-card__image');
        const onMove = (event: PointerEvent) => {
          const rect = card.getBoundingClientRect();
          const nx = (event.clientX - rect.left) / rect.width - .5;
          const ny = (event.clientY - rect.top) / rect.height - .5;
          gsap.to(card, { rotateY: nx * 4, rotateX: ny * -3, duration: .5, ease: 'power3.out' });
          if (image) gsap.to(image, { x: nx * 12, y: ny * 9, scale: 1.045, duration: .6, ease: 'power3.out' });
          card.style.setProperty('--light-x', `${(nx + .5) * 100}%`);
          card.style.setProperty('--light-y', `${(ny + .5) * 100}%`);
        };
        const onLeave = () => {
          gsap.to(card, { rotateX: 0, rotateY: 0, duration: .7, ease: 'power3.out' });
          if (image) gsap.to(image, { x: 0, y: 0, scale: 1, duration: .7, ease: 'power3.out' });
        };
        card.addEventListener('pointermove', onMove);
        card.addEventListener('pointerleave', onLeave);
        return () => {
          card.removeEventListener('pointermove', onMove);
          card.removeEventListener('pointerleave', onLeave);
        };
      });
      return () => cleanups.forEach((cleanup) => cleanup());
    });
    return () => media.revert();
  }, { scope: section });

  return (
    <section className="machine-rail" ref={section}>
      <div className="machine-rail__header shell">
        <div>
          <span className="kicker">03 / Parco macchine</span>
          <h2>Capacità<br />in sequenza.</h2>
        </div>
        <div className="machine-rail__summary">
          <span>10 tipologie</span>
          <p>Torni, centri di lavoro, preset e segatrici: l’inventario pubblicato da Gamma CNC.</p>
          <Link href="/macchinari">Inventario completo <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <div className="machine-track" ref={track}>
        {machines.slice(0, 7).map((machine) => (
          <article className="machine-card" key={machine.name} data-cursor="VIEW">
            <div className="machine-card__image">
              <Image src={machine.image} alt="Immagine del parco macchine Gamma CNC" fill sizes="(max-width: 900px) 80vw, 42vw" />
            </div>
            <div className="machine-card__light" aria-hidden="true" />
            <div className="machine-card__top"><span>{machine.index}</span><span>{machine.category}</span></div>
            <div className="machine-card__bottom">
              <h3>{machine.name}</h3>
              <span>{machine.axes ?? machine.detail ?? `${machine.quantity} unità`}</span>
            </div>
          </article>
        ))}
        <Link className="machine-track__more" href="/macchinari">
          <span>Inventario</span><strong>Vedi tutti<br />i macchinari</strong><span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
