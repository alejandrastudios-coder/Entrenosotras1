/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Entrepreneur } from './types';

export const INITIAL_ENTREPRENEURS: Entrepreneur[] = [
  {
    id: 'alejandra-mendez',
    name: 'Alejandra Méndez',
    businessName: 'Méndez Hair & Beauty',
    category: 'Estilista & Estética',
    description: 'Estilista profesional y colorista experta especializada en iluminaciones, balayage y alisados en Lake Nona.',
    fullBio: 'Hola, soy Alejandra Méndez. Ofrezco servicios de peluquería de primer nivel, especializándome en coloración avanzada (balayage, baby lights, reflejos), tratamientos de hidratación y reconstrucción profunda, alisados orgánicos de alta duración, y cortes modernos adaptados a tu estilo personal. En mi espacio en Lake Nona, priorizo siempre la salud de tu fibra capilar, utilizando productos de la más alta gama profesional. ¡Escríbeme para diseñar juntas tu nuevo look de sueño!',
    avatar: 'https://i.ibb.co/1fQwBH1c/Screenshot-2026-06-24-163407.png',
    avatarPos: 'object-[center_12%]',
    coverImage: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800&h=400',
    location: 'Lake Nona, Estados Unidos',
    rating: 5.0,
    reviewsCount: 31,
    status: 'online',
    isPremium: true,
    phone: '+17869618458',
    instagram: '@alejandrasstudio',
    email: 'alejandrastudio@gmail.com',
    products: [
      {
        id: 'am-p1',
        name: 'Balayage / Reflejos de Autor',
        description: 'Técnica de coloración avanzada y personalizada para dar luz, contraste y dimensión a tu melena con degradado natural.',
        image: 'https://i.ibb.co/rR5cS421/balayaje-despues.jpg',
        beforeImage: 'https://i.ibb.co/sd1XKSvV/balayage-antes.jpg',
        afterImage: 'https://i.ibb.co/rR5cS421/balayaje-despues.jpg',
        tag: 'Antes & Después'
      },
      {
        id: 'am-p2',
        name: 'Morena Iluminada',
        description: 'Técnica de iluminación sutil y elegante ideal para cabellos oscuros. Aporta reflejos cálidos, brillo y profundidad manteniendo la base natural.',
        image: 'https://i.ibb.co/9mykSwvD/morena-iluminada-despues.jpg',
        beforeImage: 'https://i.ibb.co/1t6HW3b9/Morena-iluminada-antes.jpg',
        afterImage: 'https://i.ibb.co/9mykSwvD/morena-iluminada-despues.jpg',
        tag: 'Antes & Después'
      }
    ],
    reviews: [
      {
        id: 'r-am-1',
        author: 'Laura S.',
        rating: 5,
        comment: 'Alejandra es la mejor estilista de Lake Nona. Me dejó un balayage perfecto, súper natural, y el cabello se siente increíblemente suave.',
        date: 'Hace 1 día'
      },
      {
        id: 'r-am-2',
        author: 'María G.',
        rating: 5,
        comment: 'Muy feliz con mi corte de pelo. Alejandra entendió exactamente lo que quería y fue súper atenta y cálida.',
        date: 'Hace 4 días'
      }
    ],
    faqs: [
      {
        question: '¿Dónde se encuentra ubicado tu salón?',
        answer: 'Atiendo de manera exclusiva y coordinada en la zona de Lake Nona, Florida. Escríbeme directamente por WhatsApp para reservar tu turno y enviarte la dirección precisa.'
      },
      {
        question: '¿Utilizas productos libres de formol para los alisados?',
        answer: 'Sí, trabajamos con alisados orgánicos certificados de última generación que no contienen formol, cuidando al máximo la salud de tu cabello y el bienestar general.'
      }
    ]
  },
  {
    id: 'pending-gastronomia',
    name: 'Espacio Reservado',
    businessName: 'Gastronomía & Sabores Latinos',
    category: 'Gastronomía',
    description: 'Casilla oficial para chef, servicio de banquetes o comida artesanal latina. En proceso de asignación y verificación.',
    fullBio: 'Este espacio del directorio oficial de Entre Nosotras está reservado para una especialista en gastronomía y servicios de catering en la Florida Central. ¿Tienes un emprendimiento gastronómico? Postula tu negocio a la red.',
    avatar: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=300&h=300',
    coverImage: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800&h=400',
    location: 'Orlando & Kissimmee, FL',
    rating: 5.0,
    reviewsCount: 0,
    status: 'offline',
    isPendingConfirm: true,
    pendingStatusLabel: 'En espera por confirmar',
    phone: '+14072181294',
    instagram: '@entrenosotras.fl',
    email: 'contacto@entrenosotras.org',
    products: [],
    reviews: [],
    faqs: [
      {
        question: '¿Cómo puedo postular mi emprendimiento gastronómico?',
        answer: 'Haz clic en "Sumar Mi Emprendimiento" o escríbenos directamente por WhatsApp para postular tu menú o catering.'
      }
    ]
  },
  {
    id: 'pending-eventos',
    name: 'Espacio Reservado',
    businessName: 'Organización de Eventos & Fiestas',
    category: 'Organización de Eventos',
    description: 'Casilla asignada a planificadoras de eventos, decoradoras y banquetes. En proceso de verificación.',
    fullBio: 'Estamos seleccionando al equipo de organización de eventos y decoración de fiestas oficial para recomendar a nuestra comunidad en Florida Central.',
    avatar: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=300&h=300',
    coverImage: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80&w=800&h=400',
    location: 'Florida Central',
    rating: 5.0,
    reviewsCount: 0,
    status: 'offline',
    isPendingConfirm: true,
    pendingStatusLabel: 'En espera por confirmar',
    phone: '+14072181294',
    instagram: '@entrenosotras.fl',
    email: 'contacto@entrenosotras.org',
    products: [],
    reviews: [],
    faqs: []
  },
  {
    id: 'pending-pasteleria',
    name: 'Espacio Reservado',
    businessName: 'Pastelería & Repostería de Autor',
    category: 'Pastelería',
    description: 'Casilla asignada a repostería artesanal, tortas personalizadas y mesas dulces por encargo. En proceso de confirmación.',
    fullBio: 'Próximamente estaremos confirmando la repostería artesanal oficial de la red. Si elaboras postres o tortas personalizadas en Florida Central, solicita tu ingreso.',
    avatar: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=300&h=300',
    coverImage: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&q=80&w=800&h=400',
    location: 'Orlando, FL',
    rating: 5.0,
    reviewsCount: 0,
    status: 'offline',
    isPendingConfirm: true,
    pendingStatusLabel: 'En espera por confirmar',
    phone: '+14072181294',
    instagram: '@entrenosotras.fl',
    email: 'contacto@entrenosotras.org',
    products: [],
    reviews: [],
    faqs: []
  },
  {
    id: 'pending-veterinaria',
    name: 'Espacio Reservado',
    businessName: 'Veterinaria & Cuidado Pet Care',
    category: 'Veterinaria',
    description: 'Casilla asignada a servicios veterinarios, estética canina y cuidado de mascotas. En proceso de validación.',
    fullBio: 'Espacio destinado para la especialista en salud animal y pet care recomendada por la red Entre Nosotras.',
    avatar: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=300&h=300',
    coverImage: 'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&q=80&w=800&h=400',
    location: 'Florida Central',
    rating: 5.0,
    reviewsCount: 0,
    status: 'offline',
    isPendingConfirm: true,
    pendingStatusLabel: 'En espera por confirmar',
    phone: '+14072181294',
    instagram: '@entrenosotras.fl',
    email: 'contacto@entrenosotras.org',
    products: [],
    reviews: [],
    faqs: []
  },
  {
    id: 'pending-aromaterapia',
    name: 'Espacio Reservado',
    businessName: 'Aromaterapia & Bienestar Holístico',
    category: 'Aromaterapia & Bienestar',
    description: 'Casilla asignada para aceites esenciales, productos de cosmetología natural y terapias holísticas. En proceso de verificación.',
    fullBio: 'Reservado para marcas de aromaterapia, cuidado natural de la piel y bienestar integral en Florida.',
    avatar: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=300&h=300',
    coverImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800&h=400',
    location: 'Orlando & Saint Cloud, FL',
    rating: 5.0,
    reviewsCount: 0,
    status: 'offline',
    isPendingConfirm: true,
    pendingStatusLabel: 'En espera por confirmar',
    phone: '+14072181294',
    instagram: '@entrenosotras.fl',
    email: 'contacto@entrenosotras.org',
    products: [],
    reviews: [],
    faqs: []
  },
  {
    id: 'pending-realtor',
    name: 'Espacio Reservado',
    businessName: 'Asesora Inmobiliaria & Realtor',
    category: 'Realtor',
    description: 'Casilla asignada para servicios de bienes raíces, compra, venta y gestión inmobiliaria en Florida.',
    fullBio: 'Buscamos y validamos a la asesora de bienes raíces certificada para orientar a nuestras emprendedoras e integrantes.',
    avatar: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=300&h=300',
    coverImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800&h=400',
    location: 'Orlando / Kissimmee, FL',
    rating: 5.0,
    reviewsCount: 0,
    status: 'offline',
    isPendingConfirm: true,
    pendingStatusLabel: 'En espera por confirmar',
    phone: '+14072181294',
    instagram: '@entrenosotras.fl',
    email: 'contacto@entrenosotras.org',
    products: [],
    reviews: [],
    faqs: []
  },
  {
    id: 'pending-moda',
    name: 'Espacio Reservado',
    businessName: 'Boutique, Moda & Accesorios',
    category: 'Moda & Accesorios',
    description: 'Casilla asignada a ropa femenina, calzado, joyería artesanal y accesorios exclusivos. En proceso de asignación.',
    fullBio: 'Espacio destinado a tiendas de moda independiente y diseñadoras de accesorios en la comunidad.',
    avatar: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=300&h=300',
    coverImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800&h=400',
    location: 'Kissimmee & Lake Nona, FL',
    rating: 5.0,
    reviewsCount: 0,
    status: 'offline',
    isPendingConfirm: true,
    pendingStatusLabel: 'En espera por confirmar',
    phone: '+14072181294',
    instagram: '@entrenosotras.fl',
    email: 'contacto@entrenosotras.org',
    products: [],
    reviews: [],
    faqs: []
  },
  {
    id: 'pending-seguros',
    name: 'Espacio Reservado',
    businessName: 'Seguros & Servicios Financieros',
    category: 'Seguros & Financieros',
    description: 'Casilla asignada para seguros de vida, salud, negocios y planificación financiera. En proceso de validación.',
    fullBio: 'Espacio reservado para agentes certificadas de seguros y asesoras financieras para la familia latina.',
    avatar: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=300&h=300',
    coverImage: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800&h=400',
    location: 'Florida Central',
    rating: 5.0,
    reviewsCount: 0,
    status: 'offline',
    isPendingConfirm: true,
    pendingStatusLabel: 'En espera por confirmar',
    phone: '+14072181294',
    instagram: '@entrenosotras.fl',
    email: 'contacto@entrenosotras.org',
    products: [],
    reviews: [],
    faqs: []
  }
];

export const FALLBACK_CHAT_RESPONSES: Record<string, string[]> = {
  'alejandra-mendez': [
    "¡Hola! Bienvenida a Méndez Hair & Beauty ✨ ¿Qué servicio te gustaría realizarte hoy?",
    "Especialmente en Lake Nona realizo trabajos de coloración avanzada y balayage espectaculares cuidando tu salud capilar. ¿Querés reservar un turno de diagnóstico gratuito?",
    "Los tratamientos de nutrición intensiva son ideales para revivir cabellos secos o maltratados. Contame un poco cómo está tu cabello."
  ]
};
