/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SpecialOffer } from './types';

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'off-flash-1',
    entrepreneurId: 'alejandra-mendez',
    entrepreneurName: 'Alejandra Méndez',
    businessName: 'Méndez Hair & Beauty',
    productName: 'Tratamiento de Hidratación Profunda Capilar & Peinado',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=600&h=400',
    description: 'Lavado terapéutico, tratamiento intensivo de queratina o hidratación profunda con ampolla y secado/modelado profesional de regalo.',
    originalPrice: 85,
    discountPrice: 50,
    offerType: 'flash',
    stockLimit: 5,
    stockSold: 3,
    couponCode: 'RELAMPAGO50'
  },
  {
    id: 'off-flash-2',
    entrepreneurId: 'maria-gomez',
    entrepreneurName: 'María Gómez',
    businessName: 'Delicias Dulces FL',
    productName: 'Caja Regalo de Alfajores Artesanales & Postres (12 Unid.)',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=600&h=400',
    description: 'Caja mixta con alfajores de dulce de leche caseros, minitartas de fruta y bombones artesanales hechos el mismo día.',
    originalPrice: 40,
    discountPrice: 25,
    offerType: 'flash',
    stockLimit: 8,
    stockSold: 5,
    couponCode: 'DULCE25'
  },
  {
    id: 'off-flash-3',
    entrepreneurId: 'carla-valero',
    entrepreneurName: 'Carla Valero',
    businessName: 'Valero Legal & Tax Services',
    productName: 'Consulta de Orientación Financiera e Impuestos Corporativos',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=600&h=400',
    description: 'Sesión personalizada de 45 minutos para estructuración de pequeños negocios en Florida, deducciones y planificación fiscal.',
    originalPrice: 120,
    discountPrice: 75,
    offerType: 'flash',
    stockLimit: 4,
    stockSold: 2,
    couponCode: 'TAXRELAMPAGO'
  }
];
