import type { ImageMetadata } from 'astro';
import analyst from '../assets/photos/analyst.jpg';
import autos from '../assets/photos/autos.jpg';
import coding from '../assets/photos/coding.jpg';
import connaught from '../assets/photos/connaught.jpg';
import designer from '../assets/photos/designer.jpg';
import laptopsTable from '../assets/photos/laptops-table.jpg';
import ledger from '../assets/photos/ledger.jpg';
import metro from '../assets/photos/metro.jpg';
import metroWindow from '../assets/photos/metro-window.jpg';
import notes from '../assets/photos/notes.jpg';
import phone from '../assets/photos/phone.jpg';
import planningCards from '../assets/photos/planning-cards.jpg';
import roadmap from '../assets/photos/roadmap.jpg';
import rooftops from '../assets/photos/rooftops.jpg';
import serverRack from '../assets/photos/server-rack.jpg';
import skyline from '../assets/photos/skyline.jpg';
import teamWindow from '../assets/photos/team-window.jpg';
import technician from '../assets/photos/technician.jpg';
import warehouse from '../assets/photos/warehouse.jpg';
import whiteboard from '../assets/photos/whiteboard.jpg';
import windowChairs from '../assets/photos/window-chairs.jpg';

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
  ledger: {
    src: ledger,
    alt: 'An older man in a blue shirt writing by hand at a table covered with papers and cloth',
    by: 'Punit Chawla',
    source: 'an-elderly-man-is-writing-at-a-desk-u5STU1A-k3M',
  },
  autos: {
    src: autos,
    alt: 'Green and yellow auto-rickshaws at a junction near the white colonnades of Connaught Place, New Delhi',
    by: 'Chirag Sharma',
    source: 'a-group-of-tuk-tuks-driving-down-a-street-szbY8GYhf30',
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
  'server-rack': {
    src: serverRack,
    alt: 'A rack of servers with orange network cables and small green lights',
    by: 'Kevin Ache',
    source: 'a-rack-of-servers-in-a-server-room-2JJ3wBHu4_0',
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
  rooftops: {
    src: rooftops,
    alt: 'The rooftops of Delhi stretching to the horizon behind a dome and minaret of Jama Masjid',
    by: 'Sergio Capuzzimati',
    source: 'aerial-view-of-city-buildings-during-daytime-LLK0mYl-lu0',
  },
  'window-chairs': {
    src: windowChairs,
    alt: 'Two armchairs by a tall office window that looks over blocks of flats',
    by: 'The Yardcoworking',
    source: 'two-brown-armchairs-by-a-window-overlooking-city-buildings-P1vIMEmJDik',
  },
  'metro-window': {
    src: metroWindow,
    alt: 'Commuters inside a Delhi Metro carriage, seen through its lit window',
    by: 'Zoshua Colah',
    source: 'commuters-inside-crowded-delhi-metro-train-lySyn_xHURo',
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
} satisfies Record<string, Entry>;

export type PhotoName = keyof typeof photos;
