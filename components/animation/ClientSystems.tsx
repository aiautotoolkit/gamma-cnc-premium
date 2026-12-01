'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ClientSystems() {
  const cursor = useRef<HTMLDivElement>(null);
  const cursorLabel = useRef<HTMLSpanElement>(null);
  const transition = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1.1,
    });
    const update = (time: number) => lenis.raf(time * 1000);
    lenis.on('scroll', () => ScrollTrigger.update());
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(update);
    };
  }, []);

  useGSAP(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
      gsap.from(element, {
        y: 44,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 88%', once: true },
      });
    });

    gsap.utils.toArray<HTMLElement>('[data-image-reveal]').forEach((element) => {
      const image = element.querySelector('img');
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: element, start: 'top 84%', once: true },
      });
      timeline.from(element, { clipPath: 'inset(0 0 100% 0)', duration: 1.15, ease: 'power3.inOut' });
      if (image) timeline.from(image, { scale: 1.12, duration: 1.35, ease: 'power3.out' }, 0);
    });
  });

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced || !cursor.current) return;

    document.documentElement.classList.add('has-custom-cursor');
    const node = cursor.current;
    const label = cursorLabel.current;
    const xTo = gsap.quickTo(node, 'x', { duration: .24, ease: 'power3.out' });
    const yTo = gsap.quickTo(node, 'y', { duration: .24, ease: 'power3.out' });

    const onMove = (event: PointerEvent) => {
      xTo(event.clientX);
      yTo(event.clientY);
    };
    const onOver = (event: PointerEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>('a, button, [data-cursor]');
      const text = target?.dataset.cursor ?? (target ? 'OPEN' : '');
      node.classList.toggle('is-active', Boolean(target));
      if (label) label.textContent = text;
    };

    window.addEventListener('pointermove', onMove);
    document.addEventListener('pointerover', onOver);
    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
    };
  }, []);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    const magnets = Array.from(document.querySelectorAll<HTMLElement>('[data-magnetic]'));
    const cleanups = magnets.map((element) => {
      const onMove = (event: PointerEvent) => {
        const rect = element.getBoundingClientRect();
        gsap.to(element, {
          x: (event.clientX - rect.left - rect.width / 2) * .16,
          y: (event.clientY - rect.top - rect.height / 2) * .16,
          duration: .35,
          ease: 'power3.out',
        });
      };
      const onLeave = () => gsap.to(element, { x: 0, y: 0, duration: .65, ease: 'elastic.out(1, .45)' });
      element.addEventListener('pointermove', onMove);
      element.addEventListener('pointerleave', onLeave);
      return () => {
        element.removeEventListener('pointermove', onMove);
        element.removeEventListener('pointerleave', onLeave);
      };
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="/"]');
      if (!link || link.target === '_blank' || !transition.current) return;
      const destination = new URL(link.href).pathname;
      if (destination === window.location.pathname) return;
      event.preventDefault();
      gsap.to(transition.current, {
        scaleY: 1,
        duration: .42,
        ease: 'power3.inOut',
        onComplete: () => { window.location.href = link.href; },
      });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <>
      <div className="custom-cursor" ref={cursor} aria-hidden="true">
        <span ref={cursorLabel} />
      </div>
      <div className="page-transition" ref={transition} aria-hidden="true">
        <span>GAMMA CNC</span>
      </div>
    </>
  );
}
