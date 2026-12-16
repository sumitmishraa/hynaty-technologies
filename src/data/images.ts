import type { ImageMetadata } from 'astro';
import type { ServiceId } from './services';
import blueCables from '../assets/photos/blue-cables.jpg';
import boardroom from '../assets/photos/boardroom.jpg';
import call from '../assets/photos/call.jpg';
import connaught from '../assets/photos/connaught.jpg';
import controlRoom from '../assets/photos/control-room.jpg';
import dataHall from '../assets/photos/data-hall.jpg';
import delhi from '../assets/photos/delhi.jpg';
import fibre from '../assets/photos/fibre.jpg';
import hospital from '../assets/photos/hospital.jpg';
import monitors from '../assets/photos/monitors.jpg';
import optics from '../assets/photos/optics.jpg';
import patching from '../assets/photos/patching.jpg';
import payment from '../assets/photos/payment.jpg';
import reports from '../assets/photos/reports.jpg';
import review from '../assets/photos/review.jpg';
import shop from '../assets/photos/shop.jpg';
import startup from '../assets/photos/startup.jpg';
import sticky from '../assets/photos/sticky.jpg';
import talking from '../assets/photos/talking.jpg';
import tangled from '../assets/photos/tangled.jpg';
import technician from '../assets/photos/technician.jpg';
import tidy from '../assets/photos/tidy.jpg';
import truck from '../assets/photos/truck.jpg';
import unplugged from '../assets/photos/unplugged.jpg';
import whiteboard from '../assets/photos/whiteboard.jpg';
import wireframes from '../assets/photos/wireframes.jpg';

interface Entry {
  src: ImageMetadata;
  alt: string;
  /** Photographer, credited in the footer of every page that uses the picture. */
  by: string;
  /** The page is unsplash.com/photos/ followed by this. */
  source: string;
}

// Every photograph is used under the Unsplash licence (unsplash.com/license): free for commercial use.
// None of them shows Hynaty's own staff, clients or office.
export const photos = {
  fibre: {
    src: fibre,
    alt: 'Yellow fibre-optic cables plugged into rows of green connectors in a network rack',
    by: 'Kirill Sh',
    source: 'fiber-optic-cables-in-network-switch-eVWWr6nmDf8',
  },
  tangled: {
    src: tangled,
    alt: 'A server rack buried under hundreds of loose, tangled cables',
    by: 'Ivan N',
    source: 'a-bunch-of-wires-and-wires-in-a-room-AfStyhXC5kM',
  },
  tidy: {
    src: tidy,
    alt: 'Blue network cables bundled neatly and plugged into a rack in order',
    by: 'U. Storsberg',
    source: 'a-blue-and-black-machine-_MauPmUJJ08',
  },
  'data-hall': {
    src: dataHall,
    alt: 'A bright aisle between rows of dark server cabinets in a data centre',
    by: 'Paul Hanaoka',
    source: 'a-long-hallway-with-glass-doors-leading-to-another-room-s0XabTAKvak',
  },
  monitors: {
    src: monitors,
    alt: 'A developer working at two screens filled with code in a dark room',
    by: 'Mohammad Rahmani',
    source: 'man-in-black-long-sleeve-shirt-using-computer-_Fx34KeqIEw',
  },
  wireframes: {
    src: wireframes,
    alt: 'A hand sketching the screens of a mobile app on paper',
    by: 'Amélie Mourichon',
    source: 'person-holding-pen-near-paper-sv8oOQaUb-o',
  },
  reports: {
    src: reports,
    alt: 'An analyst at a desk reading a bar chart on a laptop',
    by: 'litoon dev',
    source: 'a-man-sitting-in-front-of-a-laptop-computer-NOZETh4j2FE',
  },
  'control-room': {
    src: controlRoom,
    alt: 'An operator watching a wall of monitoring screens in a control room',
    by: 'Tasha Kostyuk',
    source: 'a-man-sitting-in-front-of-multiple-monitors-TtMKq3lJm-U',
  },
  patching: {
    src: patching,
    alt: 'An engineer plugging network cables into a server rack',
    by: 'ThisisEngineering',
    source: 'man-in-black-and-white-plaid-dress-shirt-zBLtU0zbJcU',
  },
  whiteboard: {
    src: whiteboard,
    alt: 'Two colleagues drawing a system plan on a whiteboard',
    by: 'Kaleidico',
    source: 'man-wearing-gray-polo-shirt-beside-dry-erase-board-3V8xo5Gbusk',
  },
  payment: {
    src: payment,
    alt: 'A customer holding a bank card over a payment terminal',
    by: 'Nathana Rebouças',
    source: 'a-person-holding-a-credit-card-in-front-of-a-machine-3YSDTzqnVtQ',
  },
  shop: {
    src: shop,
    alt: 'A shopkeeper sitting among glass cabinets packed with bangles',
    by: 'Lewis J Goetz',
    source: 'man-holding-newspaper-APW4dNHPxJs',
  },
  truck: {
    src: truck,
    alt: 'A painted goods truck on an Indian highway with Horn Please written across the back',
    by: 'Siddhesh Mangela',
    source: 'a-large-truck-driving-down-a-street-next-to-a-white-car-IXi9rM9yMPM',
  },
  hospital: {
    src: hospital,
    alt: 'A clean, empty hospital corridor with green waiting chairs',
    by: 'Tasha Kostyuk',
    source: 'empty-hospital-corridor-with-benches-and-doors-Pk-KuizxQv8',
  },
  startup: {
    src: startup,
    alt: 'A modern shared office with blue seating, white desks and black chairs',
    by: 'The Yardcoworking',
    source: 'modern-office-space-with-blue-seating-and-desks-hhkbgL35J5I',
  },
  boardroom: {
    src: boardroom,
    alt: 'A team around a long meeting table listening to a colleague at a screen',
    by: 'Smartworks Coworking',
    source: 'people-sitting-at-the-table-looking-to-another-person-standing-in-front-of-them-Uz8THWPXwhI',
  },
  talking: {
    src: talking,
    alt: 'Two men sitting and talking in a bright courtyard',
    by: 'DP Singh Bhullar',
    source: 'two-men-talking-on-sunlit-patio-9EvHU74U0-Q',
  },
  optics: {
    src: optics,
    alt: 'Aqua fibre cables plugged into a switch, its port lights glowing orange',
    by: 'Lightsaber Collection',
    source: 'a-bunch-of-wires-that-are-connected-to-a-server-T-IN5o3kxyA',
  },
  delhi: {
    src: delhi,
    alt: 'The roofs of New Delhi with high towers on the horizon',
    by: 'Zoshua Colah',
    source: 'urban-cityscape-in-new-delhi-Or21sB2eYU8',
  },
  call: {
    src: call,
    alt: 'A man in a chair on a balcony, talking on his phone',
    by: 'Paras Kapoor',
    source: 'a-man-sitting-in-a-chair-talking-on-a-cell-phone-hC2WPoZMRUg',
  },
  connaught: {
    src: connaught,
    alt: 'A white colonnaded corner building in Connaught Place, New Delhi, in morning light',
    by: 'Deepak Swarnkar',
    source: 'a-large-white-building-sitting-on-the-side-of-a-street-DLIo9wm1zso',
  },
  technician: {
    src: technician,
    alt: 'A technician in an orange vest wiring equipment inside a server cabinet',
    by: 'Valentin Lacoste',
    source: 'technician-working-on-server-equipment-with-tools-ufT32_VFS-I',
  },
  unplugged: {
    src: unplugged,
    alt: 'A hand holding an unplugged network cable in front of an empty blue socket',
    by: '2H Media',
    source: 'a-person-holding-a-blue-and-white-object-in-their-hand-HAWbM1VDBQI',
  },
  'blue-cables': {
    src: blueCables,
    alt: 'Dark blue network cables falling in order from a patch panel with small yellow lights',
    by: 'Scott Rodgerson',
    source: 'a-bunch-of-blue-wires-connected-to-each-other-PSpf_XgOM5w',
  },
  review: {
    src: review,
    alt: 'Two people reviewing code together on a laptop',
    by: 'Christina @ wocintechchat.com M',
    source: 'woman-using-macbook-FVgECvTjlBQ',
  },
  sticky: {
    src: sticky,
    alt: 'Two colleagues arranging a project plan on a glass wall with paper notes',
    by: 'airfocus',
    source: 'people-collaborating-on-project-plan-v89zhr0iBFY',
  },
} satisfies Record<string, Entry>;

export type PhotoName = keyof typeof photos;

export const servicePhoto: Record<ServiceId, { name: PhotoName; focus: string }> = {
  consulting: { name: 'whiteboard', focus: '50% 40%' },
  cloud: { name: 'data-hall', focus: '50% 60%' },
  web: { name: 'wireframes', focus: '60% 35%' },
  devops: { name: 'monitors', focus: '55% 40%' },
  data: { name: 'reports', focus: '62% 50%' },
  security: { name: 'control-room', focus: '50% 60%' },
  it: { name: 'patching', focus: '60% 45%' },
};
