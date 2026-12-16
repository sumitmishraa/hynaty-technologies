import type { ImageMetadata } from 'astro';
import analyst from '../assets/photos/analyst.jpg';
import coding from '../assets/photos/coding.jpg';
import connaught from '../assets/photos/connaught.jpg';
import designer from '../assets/photos/designer.jpg';
import laptopsTable from '../assets/photos/laptops-table.jpg';
import metro from '../assets/photos/metro.jpg';
import notes from '../assets/photos/notes.jpg';
import phone from '../assets/photos/phone.jpg';
import planningCards from '../assets/photos/planning-cards.jpg';
import roadmap from '../assets/photos/roadmap.jpg';
import skyline from '../assets/photos/skyline.jpg';
import teamWindow from '../assets/photos/team-window.jpg';
import technician from '../assets/photos/technician.jpg';
import warehouse from '../assets/photos/warehouse.jpg';
import whiteboard from '../assets/photos/whiteboard.jpg';
import meeting from '../assets/photos/meeting.jpg';
import developers from '../assets/photos/developers.jpg';
import securityScreen from '../assets/photos/security-screen.jpg';
import cables from '../assets/photos/cables.jpg';
import doctor from '../assets/photos/doctor.jpg';
import saris from '../assets/photos/saris.jpg';
import mill from '../assets/photos/mill.jpg';

interface Entry {
  src: ImageMetadata;
  alt: string;
  by: string;
  /** Page on unsplash.com/photos/ */
  source: string;
}

// Every picture on the site. All are free for commercial use under the Unsplash licence
// (https://unsplash.com/license). None shows Hynaty's own people, clients or office:
// to use your own, replace the file in src/assets/photos and update the alt text here.
export const photos = {
  'team-window': {
    src: teamWindow,
    alt: 'A small group talking around a wooden table, seen through an office window',
    by: 'Redd Francisco',
    source: 'people-sitting-on-chair-5U_28ojjgms',
  },
  warehouse: {
    src: warehouse,
    alt: 'A worker carrying a sack on one shoulder past tall stacks in a pale green warehouse',
    by: 'Ajith S',
    source: 'woman-in-blue-long-sleeve-shirt-and-black-pants-standing-on-gray-concrete-floor-FDLTHjU_k0Q',
  },
  roadmap: {
    src: roadmap,
    alt: 'A hand pointing at the second step of a plan drawn on a whiteboard',
    by: 'Slidebean',
    source: 'person-writing-on-white-board-iW9oP7Ljkbg',
  },
  analyst: {
    src: analyst,
    alt: 'A woman with glasses smiling at what she reads on her laptop',
    by: 'Veera Batlu',
    source: 'a-woman-sitting-in-front-of-a-laptop-computer-_UVUzbC-kIM',
  },
  coding: {
    src: coding,
    alt: 'Hands typing code on a laptop beside a window, with a mug and a plant on the desk',
    by: 'Nubelson Fernandes',
    source: 'person-coding-on-laptop-workspace-UcYBL5V0xWQ',
  },
  technician: {
    src: technician,
    alt: 'A technician in an orange vest wiring equipment inside a server cabinet',
    by: 'Valentin Lacoste',
    source: 'technician-working-on-server-equipment-with-tools-ufT32_VFS-I',
  },
  'laptops-table': {
    src: laptopsTable,
    alt: 'Three people working on laptops around one wooden table',
    by: 'Annie Spratt',
    source: 'selective-focus-photography-of-woman-and-man-using-macbook-pro-on-table-dWYU3i-mqEo',
  },
  notes: {
    src: notes,
    alt: 'A woman writing in a notebook beside her laptop at a sunlit table',
    by: 'Sweet Life',
    source: 'a-woman-sitting-at-a-table-with-a-laptop-TJTw4djEhGg',
  },
  whiteboard: {
    src: whiteboard,
    alt: 'Two people sketching a system together on a whiteboard',
    by: 'Kaleidico',
    source: 'two-people-drawing-on-whiteboard-26MJGnCM0Wc',
  },
  designer: {
    src: designer,
    alt: 'A man in a grey sweatshirt working on a page layout on a large screen',
    by: 'Studio Republic',
    source: 'man-in-gray-sweatshirt-sitting-on-chair-in-front-of-imac-fotKKqWNMQ4',
  },
  metro: {
    src: metro,
    alt: 'A Delhi Metro train on its raised track among palm trees',
    by: 'Zoshua Colah',
    source: 'delhi-metro-train-on-elevated-track-1vqKMMOfmQs',
  },
  phone: {
    src: phone,
    alt: 'A man with round glasses and a marigold T-shirt smiling on a phone call',
    by: 'Alok Singh',
    source: 'a-man-with-glasses-talking-on-a-cell-phone-pqlWwAMfOOI',
  },
  connaught: {
    src: connaught,
    alt: 'A white colonnaded corner building in Connaught Place, New Delhi, in morning light',
    by: 'Deepak Swarnkar',
    source: 'a-large-white-building-sitting-on-the-side-of-a-street-DLIo9wm1zso',
  },
  'planning-cards': {
    src: planningCards,
    alt: 'A hand pinning a screen design to a wall of plans joined up with thread',
    by: 'Alvaro Reyes',
    source: 'person-working-on-blue-and-white-paper-on-board-qWwpHwip31M',
  },
  skyline: {
    src: skyline,
    alt: 'Office towers rising behind a green park under a blue sky in New Delhi',
    by: 'Nitin Taiwal',
    source: 'a-view-of-a-park-with-a-lot-of-trees-and-buildings-in-the-background-dG_Nm9ZMvXM',
  },
  meeting: {
    src: meeting,
    alt: 'Six colleagues with laptops around a conference table, city blocks behind them',
    by: 'Ngital',
    source: 'six-colleagues-collaborating-around-a-conference-table-with-laptops-RdEFWm0N84o',
  },
  developers: {
    src: developers,
    alt: 'Developers working side by side on laptops at a long white table',
    by: 'Ofspace LLC',
    source: 'a-group-of-people-sitting-around-a-table-with-laptops-TSqG5q3zRQs',
  },
  'security-screen': {
    src: securityScreen,
    alt: 'A screen listing the security and privacy state of a computer, with ticks and warnings',
    by: 'Zulfugar Karimov',
    source: 'a-security-and-privacy-dashboard-with-its-status--nBClEqKKVM',
  },
  cables: {
    src: cables,
    alt: 'Blue and white network cables plugged into a numbered panel',
    by: 'Jordan Harrison',
    source: 'blue-utp-cord-40XgDxBfYXM',
  },
  doctor: {
    src: doctor,
    alt: 'A young doctor in a white coat with a stethoscope, arms folded, against a red wall',
    by: 'Fotos',
    source: 'a-woman-in-a-white-coat-H9lg5Noj660',
  },
  saris: {
    src: saris,
    alt: 'Mannequins in bright orange saris in a shop window',
    by: 'Ranmali Kirinde',
    source: 'mannequins-in-traditional-indian-saris-displayed-in-store-window-NLxe33-GgVU',
  },
  mill: {
    src: mill,
    alt: 'Teal weaving machinery in a long, bright textile mill',
    by: 'Lalit Kumar',
    source: 'a-large-room-with-blue-machines-uDoezY1cPLY',
  },
} satisfies Record<string, Entry>;

export type PhotoName = keyof typeof photos;
