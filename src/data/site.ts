// Every company fact on the site comes from this file. Change it here and it changes everywhere.
export const site = {
  name: 'Hynaty Technologies',
  legalName: 'Hynaty Technologies Pvt Ltd',
  shortName: 'Hynaty',
  description:
    'Hynaty Technologies builds and runs cloud, web, DevOps, data and security systems for growing businesses, from Pragati Tower in New Delhi.',
  address: {
    office: '506, 5th Floor',
    building: 'Pragati Tower',
    area: 'Rajendra Place',
    city: 'New Delhi',
    country: 'India',
  },
  phone: { display: '+91 70659 59023', tel: '+917065959023', whatsapp: '917065959023' },
  email: 'info@hynatytech.com',
} as const;

export const mapUrl =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('Pragati Tower, Rajendra Place, New Delhi');

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/why-us', label: 'Why choose us' },
  { href: '/about', label: 'About us' },
  { href: '/contact', label: 'Contact us' },
] as const;
