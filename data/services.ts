export type Service = {
  id: string;
  index: string;
  title: string;
  eyebrow: string;
  description: string;
  detail: string;
  image: string;
  gallery: readonly string[];
};

export const services: readonly Service[] = [
  {
    id: 'tornitura',
    index: '01',
    title: 'Tornitura CNC',
    eyebrow: 'Controllo / Finitura',
    description:
      'Lavorazioni CNC e da barra sviluppate per rispondere alle esigenze del cliente con rapidità e precisione.',
    detail:
      'Il processo viene articolato tra sgrossatura e finitura: la forma viene progressivamente definita fino a raggiungere la dimensione richiesta e una superficie corretta.',
    image: '/images/services/gallery-04.jpg',
    gallery: [
      '/images/services/turning-02.jpg',
      '/images/services/gallery-02.jpg',
      '/images/services/gallery-03.jpg',
    ],
  },
  {
    id: 'fresatura',
    index: '02',
    title: 'Fresatura CNC',
    eyebrow: 'Geometria / Complessità',
    description:
      'Lavorazioni di fresatura su misura, realizzate a partire dal progetto e dalle necessità specifiche del cliente.',
    detail:
      'Il reparto utilizza utensili a controllo computerizzato per affrontare pezzi di diversa complessità con precisione millimetrica e centesimale.',
    image: '/images/services/milling-01.jpg',
    gallery: [
      '/images/services/milling-02.jpg',
      '/images/services/gallery-09.jpg',
      '/images/services/gallery-11.jpg',
    ],
  },
  {
    id: 'saldatura',
    index: '03',
    title: 'Saldatura',
    eyebrow: 'TIG / MIG / MAG',
    description:
      'Gamma CNC esegue lavorazioni di saldatura TIG, MIG e MAG con processi scelti in funzione del componente.',
    detail:
      'La saldatura TIG impiega un elettrodo infusibile in tungsteno sotto protezione di gas inerte; i processi MIG e MAG utilizzano un arco con metallo sotto protezione di gas.',
    image: '/images/services/welding-01.jpg',
    gallery: [
      '/images/services/gallery-10.jpg',
      '/images/services/gallery-12.jpg',
      '/images/services/gallery-15.jpg',
    ],
  },
] as const;
