export type Machine = {
  index: string;
  name: string;
  category: string;
  axes?: string;
  detail?: string;
  quantity: number;
  image: string;
};

export const machines: readonly Machine[] = [
  {
    index: '01',
    name: 'PUMA 240 M',
    category: 'Tornio CNC',
    axes: '3 assi',
    quantity: 1,
    image: '/images/machines/machine-07.jpg',
  },
  {
    index: '02',
    name: 'GOODWAY GCL-2',
    category: 'Tornio CNC',
    axes: '2 assi',
    quantity: 1,
    image: '/images/machines/machine-02.jpg',
  },
  {
    index: '03',
    name: 'MIYANO CNC',
    category: 'Tornio CNC',
    axes: '3 assi',
    quantity: 1,
    image: '/images/machines/machine-03.jpg',
  },
  {
    index: '04',
    name: 'HAAS VF2',
    category: 'Centro di lavoro verticale',
    axes: '3 assi',
    quantity: 1,
    image: '/images/machines/machine-04.jpg',
  },
  {
    index: '05',
    name: 'AKIRA-SEIKI Preforma V5',
    category: 'Centro di lavoro verticale',
    axes: '3 assi',
    quantity: 1,
    image: '/images/machines/machine-11.jpg',
  },
  {
    index: '06',
    name: 'EUMA ME 650S',
    category: 'Centro di lavoro',
    axes: '3 assi',
    detail: '2 pallet',
    quantity: 1,
    image: '/images/machines/machine-05.jpg',
  },
  {
    index: '07',
    name: 'STAMA MC 531/S',
    category: 'Centro di lavoro',
    axes: '5 assi',
    quantity: 1,
    image: '/images/machines/machine-01.jpg',
  },
  {
    index: '08',
    name: 'PRESET P499 M.CONTI',
    category: 'Preset utensili',
    quantity: 1,
    image: '/images/machines/machine-14.jpg',
  },
  {
    index: '09',
    name: 'SHARK 260 Manuale',
    category: 'Segatrice',
    quantity: 2,
    image: '/images/machines/machine-09.jpg',
  },
  {
    index: '10',
    name: 'Tornio parallelo',
    category: 'Tornio',
    quantity: 1,
    image: '/images/machines/machine-06.jpg',
  },
] as const;
