export const company = {
  name: 'GAMMA CNC S.R.L.',
  shortName: 'GAMMA CNC',
  slogan: 'Come promesso.',
  address: 'Via Norvegia, 7–9, 42124 Reggio Emilia RE',
  addressUrl: 'https://www.google.com/maps/search/?api=1&query=Via+Norvegia+7-9+42124+Reggio+Emilia+RE',
  phoneDisplay: '+39 329 772 1938',
  phone: '+393297721938',
  email: 'gammacncsrl@gmail.com',
  directEmail: 'youness@gammacnc.it',
  hours: [
    'Lunedì–Venerdì: 8:00–17:30',
    'Sabato e Domenica: chiuso',
  ],
  mission:
    'Fornire soluzioni industriali a problemi urgenti, materializzando idee ingegnose e offrendo un servizio chiavi in mano.',
  commitment:
    'Progettiamo, produciamo e ripariamo componenti meccanici con l’obiettivo di aiutare ogni cliente a migliorare le proprie attrezzature e la propria produttività.',
} as const;

export const navigation = [
  { href: '/azienda', label: 'Azienda' },
  { href: '/lavorazioni', label: 'Lavorazioni' },
  { href: '/macchinari', label: 'Macchinari' },
  { href: '/rivenditore-macchine-utensile', label: 'Rivenditore' },
  { href: '/lavora-con-noi', label: 'Lavora con noi' },
  { href: '/contatti', label: 'Contatti' },
] as const;
