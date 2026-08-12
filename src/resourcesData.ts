/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CommunityResource {
  id: string;
  title: string;
  category: 'Iglesias' | 'Centros Gratuitos' | 'Donaciones' | 'Recursos para la Mujer' | 'Directorio Comunitario';
  subtitle: string;
  description: string;
  zone: string; // e.g., "Orlando", "Deltona", "Kissimmee", "Saint Cloud", "Central Florida"
  address: string;
  phone: string;
  whatsapp?: string;
  schedule: string;
  activities: string[];
  website?: string;
  badgeTag?: string;
  isVerified?: boolean;
}

export const RESOURCE_CATEGORIES = [
  'Todos',
  'Iglesias',
  'Centros Gratuitos',
  'Donaciones',
  'Recursos para la Mujer',
  'Directorio Comunitario'
] as const;

export const INITIAL_RESOURCES: CommunityResource[] = [];
