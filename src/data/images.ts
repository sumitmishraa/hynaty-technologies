import type { ImageMetadata } from 'astro';
import type { ServiceId } from './services';
import advice from '../assets/photos/advice.jpg';
import call from '../assets/photos/call.jpg';
import charts from '../assets/photos/charts.jpg';
import connaught from '../assets/photos/connaught.jpg';
import doctor from '../assets/photos/doctor.jpg';
import handshake from '../assets/photos/handshake.jpg';
import headset from '../assets/photos/headset.jpg';
import helping from '../assets/photos/helping.jpg';
import highfive from '../assets/photos/highfive.jpg';
import laughing from '../assets/photos/laughing.jpg';
import meeting from '../assets/photos/meeting.jpg';
import notes from '../assets/photos/notes.jpg';
import outdoors from '../assets/photos/outdoors.jpg';
import phone from '../assets/photos/phone.jpg';
import shop from '../assets/photos/shop.jpg';
import startup from '../assets/photos/startup.jpg';
import talking from '../assets/photos/talking.jpg';
import team from '../assets/photos/team.jpg';
import warehouse from '../assets/photos/warehouse.jpg';
import website from '../assets/photos/website.jpg';

interface Entry {
  src: ImageMetadata;
  alt: string;
  /** Photographer, credited in the footer of every page that uses the picture. */
  by: string;
  /** The page is unsplash.com/photos/ followed by this. */
  source: string;
}

// Every photograph is used under the Unsplash licence (unsplash.com/license): free for commercial use.
// None of them shows Hynaty's own staff, customers or office.
export const photos = {
  team: {
    src: team,
    alt: 'Four colleagues smiling around a laptop at a wooden table',
    by: 'Jud Mackrill',
    source: 'four-coworkers-smiling-around-laptop-at-table-Of_m3hMsoAA',
  },
  website: {
    src: website,
    alt: 'Two people looking at a website on a laptop, with coffee on the table',
    by: 'The Connected Narrative',
    source: 'a-person-working-on-a-laptop-aEv8ednzJ2E',
  },
  headset: {
    src: headset,
    alt: 'A smiling woman wearing a headset at a helpdesk',
    by: 'Charanjeet Dhiman',
    source: 'women-wearing-headsets-in-workspace-mHusyBu4bxM',
  },
  outdoors: {
    src: outdoors,
    alt: 'Two people working on a laptop at a café table among green trees',
    by: 'Yash Parashar',
    source: 'a-man-and-a-woman-sitting-at-a-table-with-a-laptop-qMnPOToyQ4c',
  },
  phone: {
    src: phone,
    alt: 'Hands holding a phone beside an open laptop and a green plant',
    by: 'Jakub Żerdzicki',
    source: 'hands-hold-a-phone-near-a-laptop-Xw9ESHtKA3w',
  },
  charts: {
    src: charts,
    alt: 'Four people around a table with printed charts, seen from above',
    by: 'Vitaly Gariev',
    source: 'diverse-team-collaborating-around-a-table-with-charts-vasBHKO3GSs',
  },
  highfive: {
    src: highfive,
    alt: 'Two developers laughing and giving each other a high five at their laptops',
    by: 'phyo min',
    source: 'two-men-sitting-at-a-table-with-a-laptop-fpGNSxvx1g8',
  },
  advice: {
    src: advice,
    alt: 'Two people talking in a bright office, one holding a cup',
    by: 'Vitaly Gariev',
    source: 'two-colleagues-discussing-ideas-in-a-modern-office-EQJbQS0tUic',
  },
  meeting: {
    src: meeting,
    alt: 'Six colleagues with laptops around a meeting table beside a large window',
    by: 'Ngital',
    source: 'six-colleagues-collaborating-around-a-conference-table-with-laptops-RdEFWm0N84o',
  },
  shop: {
    src: shop,
    alt: 'A smiling young shopkeeper behind her counter in a pink embroidered kurta',
    by: 'Bill Fairs',
    source: 'a-smiling-young-woman-in-a-pink-embroidered-shirt-dQ_wawhNzT4',
  },
  doctor: {
    src: doctor,
    alt: 'A smiling older doctor with a stethoscope around his neck',
    by: 'Frederick Medina',
    source: 'a-man-with-a-stethoscope-on-his-neck-PZym9GEP5I0',
  },
  warehouse: {
    src: warehouse,
    alt: 'A smiling woman in a blue shirt at a computer in a warehouse',
    by: 'EqualStock',
    source: 'woman-working-at-a-desk-in-a-factory-h8H_tTEDE0Y',
  },
  startup: {
    src: startup,
    alt: 'Young colleagues working on laptops around a shared white table',
    by: 'Ofspace LLC',
    source: 'a-group-of-people-sitting-around-a-table-with-laptops-TSqG5q3zRQs',
  },
  helping: {
    src: helping,
    alt: 'A woman helping a colleague with something on his computer',
    by: 'Vitaly Gariev',
    source: 'two-colleagues-collaborating-on-a-computer-screen-0xvyG-lW0oE',
  },
  handshake: {
    src: handshake,
    alt: 'A smiling woman in a black jacket shaking hands across a table',
    by: 'Resume Genius',
    source: 'a-woman-shaking-hands-with-another-woman-sitting-at-a-table-IESB4iFVuzA',
  },
  notes: {
    src: notes,
    alt: 'Two colleagues going through a notebook together beside a laptop',
    by: 'Vitaly Gariev',
    source: 'a-man-and-a-woman-sitting-at-a-table-looking-at-a-laptop-M2lMs1qK54g',
  },
  laughing: {
    src: laughing,
    alt: 'Six young friends laughing together around a desk in a warm yellow room',
    by: 'Sanket Mishra',
    source: 'a-group-of-people-sitting-around-a-wooden-table-LCwo5opgr9M',
  },
  call: {
    src: call,
    alt: 'A smiling man in yellow-tinted glasses talking on his phone',
    by: 'Badreddine Farhi',
    source: 'a-man-wearing-sunglasses-talking-on-a-cell-phone-zvQTmQ29k3o',
  },
  talking: {
    src: talking,
    alt: 'Two men sitting and talking in a bright courtyard',
    by: 'DP Singh Bhullar',
    source: 'two-men-talking-on-sunlit-patio-9EvHU74U0-Q',
  },
  connaught: {
    src: connaught,
    alt: 'A white colonnaded corner building in Connaught Place, New Delhi, in morning light',
    by: 'Deepak Swarnkar',
    source: 'a-large-white-building-sitting-on-the-side-of-a-street-DLIo9wm1zso',
  },
} satisfies Record<string, Entry>;

export type PhotoName = keyof typeof photos;

export const servicePhoto: Record<ServiceId, { name: PhotoName; focus: string }> = {
  web: { name: 'website', focus: '50% 45%' },
  it: { name: 'headset', focus: '45% 60%' },
  cloud: { name: 'outdoors', focus: '50% 42%' },
  security: { name: 'phone', focus: '60% 45%' },
  data: { name: 'charts', focus: '55% 50%' },
  devops: { name: 'highfive', focus: '70% 45%' },
  consulting: { name: 'advice', focus: '50% 40%' },
};
