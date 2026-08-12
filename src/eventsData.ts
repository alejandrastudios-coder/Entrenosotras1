/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface EventItem {
  id: string;
  title: string;
  subtitle?: string;
  date: string;
  dateIso: string; // ISO date format YYYY-MM-DD for accurate dynamic sorting & status calculation
  time?: string;
  location: string;
  category: 'Networking' | 'Masterclass' | 'Encuentro' | 'Expo' | 'Taller' | 'Conferencia';
  status: 'upcoming' | 'completed';
  description: string;
  fullDetails?: string;
  image: string;
  imagePos?: string;
  videoUrl?: string;
  videoUrls?: string[];
  galleryImages?: string[];
  attendeesCount?: number;
  rsvpWaLink?: string;
  featured?: boolean;
}

export const INITIAL_EVENTS: EventItem[] = [
  {
    id: 'belleza-entre-nosotras-2025',
    title: 'Encuentra Tu Belleza Entre Nosotras',
    subtitle: 'Experiencias de Cuidado, Tips de Belleza & Red de Mujeres',
    date: '26 de Octubre, 2025',
    dateIso: '2025-10-26',
    time: '11:00 AM - 4:00 PM EST',
    location: 'Pixon at Lake Nona, FL',
    category: 'Encuentro',
    status: 'completed',
    description: 'Un espacio exclusivo creado para inspirarse, aprender y consentirse. Tips de belleza, cuidado de la piel, bienestar, networking, regalos y energía femenina.',
    fullDetails: 'Celebrado el 26 de Octubre de 2025 en Pixon at Lake Nona, el encuentro "Encuentra Tu Belleza Entre Nosotras" reunió a decenas de emprendedoras y creativas en una jornada inolvidable de cuidado integral, aprendizaje y conexiones de alto valor. Revive la experiencia a través de los videos oficiales y el flyer conmemorativo.',
    image: 'https://i.ibb.co/jqHm394/Whats-App-Image-2026-07-29-at-10-19-04-PM-1.jpg',
    imagePos: 'object-[center_20%]',
    videoUrl: 'https://player.vimeo.com/video/1214152632?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    videoUrls: [
      'https://player.vimeo.com/video/1214152632?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
      'https://player.vimeo.com/video/1214152631?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479'
    ],
    galleryImages: [
      'https://i.ibb.co/jqHm394/Whats-App-Image-2026-07-29-at-10-19-04-PM-1.jpg'
    ],
    attendeesCount: 40,
    featured: true
  },
  {
    id: 'cafe-entre-nosotras-2025',
    title: 'Café Entre Nosotras',
    subtitle: '1er Encuentro Oficial & Networking de Emprendedoras',
    date: '27 de Julio, 2025',
    dateIso: '2025-07-27',
    time: 'Jornada Inaugural',
    location: 'Florida Central',
    category: 'Encuentro',
    status: 'completed',
    description: 'Nuestro histórico primer café de encuentro. Un espacio íntimo e inspirador donde las emprendedoras compartieron sus proyectos, experiencias y crearon lazos estratégicos.',
    fullDetails: 'El 27 de Julio de 2025 marcamos el inicio oficial de nuestra comunidad con el primer "Café Entre Nosotras". Fue una jornada llena de emoción, historias de superación, intercambio de ideas de negocio y profundo apoyo mutuo. Disfruta a continuación de las fotografías oficiales en alta resolución y las memorias en video de este gran hito inaugural.',
    image: 'https://i.ibb.co/DfK39tLY/Flayer-cafe.jpg',
    imagePos: 'object-[center_20%]',
    videoUrl: 'https://player.vimeo.com/video/1214152633?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    videoUrls: [
      'https://player.vimeo.com/video/1214152633?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
      'https://player.vimeo.com/video/1215324843?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479'
    ],
    galleryImages: [
      'https://i.ibb.co/DfK39tLY/Flayer-cafe.jpg',
      'https://i.ibb.co/hx1BCnsd/cafe-1.jpg',
      'https://i.ibb.co/d4gszDB9/cafe-2.jpg',
      'https://i.ibb.co/Q38s9MgX/cafe-3.jpg',
      'https://i.ibb.co/JwBf11Qc/cafe-4.jpg'
    ],
    attendeesCount: 25,
    featured: true
  }
];

/**
 * Helper to process events dynamically:
 * 1. Checks current date YYYY-MM-DD. If an upcoming event's dateIso has passed, automatically shifts status to 'completed'.
 * 2. Sorts events strictly chronologically by dateIso (most recent first).
 */
export function getSortedAndProcessedEvents(eventsList: EventItem[] = INITIAL_EVENTS): EventItem[] {
  const todayStr = new Date().toISOString().slice(0, 10); // e.g. '2026-08-03'

  const processed = eventsList.map((evt) => {
    // If the event is marked upcoming but its dateIso is strictly less than today, auto-transition to completed
    let currentStatus = evt.status;
    if (evt.status === 'upcoming' && evt.dateIso && evt.dateIso < todayStr) {
      currentStatus = 'completed';
    }
    return {
      ...evt,
      status: currentStatus
    };
  });

  // Sort strictly by dateIso descending (most recent realization date first)
  return processed.sort((a, b) => {
    if (a.dateIso > b.dateIso) return -1;
    if (a.dateIso < b.dateIso) return 1;
    return 0;
  });
}
