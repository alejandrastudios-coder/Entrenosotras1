/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Entrepreneur } from './types';
import { LOCAL_IMAGES } from './assets/localImages';

export const INITIAL_ENTREPRENEURS: Entrepreneur[] = [
  {
    id: 'alejandra-mendez',
    name: 'Alejandra Méndez',
    businessName: 'Alejandrastudios',
    category: 'Estilista & Estética',
    welcomeTitle: 'Bienvenidos a Alejandrastudios',
    welcomeQuote: 'Un espacio diseñado en Lake Nona para realzar tu belleza, cuidar tu cabello y hacerte sentir radiante.',
    soundTheme: 'breeze',
    description: 'Estilista profesional y colorista experta especializada en iluminaciones, balayage y alisados en Lake Nona.',
    fullBio: 'Hola, soy Alejandra Méndez. Ofrezco servicios de peluquería de primer nivel, especializándome en coloración avanzada (balayage, baby lights, reflejos), tratamientos de hidratación y reconstrucción profunda, alisados orgánicos de alta duración, y cortes modernos adaptados a tu estilo personal. En mi espacio en Lake Nona, priorizo siempre la salud de tu fibra capilar, utilizando productos de la más alta gama profesional. ¡Escríbeme para diseñar juntas tu nuevo look de sueño!',
    avatar: LOCAL_IMAGES.alejandraPortrait,
    avatarPos: 'object-[center_12%]',
    coverImage: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800&h=400',
    location: 'Lake Nona, Estados Unidos',
    rating: 0,
    reviewsCount: 0,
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
        image: LOCAL_IMAGES.hairBalayage,
        tag: 'Colorimetría Élite'
      },
      {
        id: 'am-p2',
        name: 'Morena Iluminada',
        description: 'Técnica de iluminación sutil y elegante ideal para cabellos oscuros. Aporta reflejos cálidos, brillo y profundidad manteniendo la base natural.',
        image: LOCAL_IMAGES.hairBalayage,
        tag: 'Tendencia Natural'
      }
    ],
    reviews: [],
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
    id: 'lulu-print',
    name: 'Lucibell Da Silva',
    businessName: 'Lulu Print',
    category: 'Impresión & Personalización',
    welcomeTitle: 'Bienvenidos a Lulu Print',
    welcomeQuote: '¡Tu idea, nuestra creatividad! Damos vida a camisetas, tazas, regalos y piezas personalizadas en Orlando.',
    soundTheme: 'creative-atelier',
    description: 'Hacemos realidad tus ideas • Diseño, impresión y personalización de camisetas, uniformes, tazas, termos, stickers y banners.',
    fullBio: 'Lulu Print es un negocio de personalización e impresión donde transformamos tus ideas en productos únicos. Ofrecemos diseños personalizados e impresión en una gran variedad de productos, como camisetas, textiles, bolsos, tazas, termos, artículos promocionales, stickers, banners y mucho más. Trabajamos tanto con clientes individuales como con negocios, eventos, equipos y organizaciones.\n\n¡Tu idea, nuestra creatividad! En Lulu Print damos vida a tus ideas a través del diseño, la impresión y la personalización. Creamos productos únicos para negocios, eventos, equipos y ocasiones especiales: ropa personalizada, uniformes, artículos promocionales, regalos, banners, stickers, decoración y mucho más. ✨ ¡Si puedes imaginarlo, podemos hacerlo realidad!',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400',
    avatarPos: 'object-[center_20%]',
    coverImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800&h=400',
    location: 'Orlando, Florida',
    rating: 0,
    reviewsCount: 0,
    status: 'online',
    isPremium: true,
    phone: '+14077283466',
    instagram: '@lulu.print',
    email: 'luluprintusa@gmail.com',
    products: [
      {
        id: 'lp-p1',
        name: 'Camisetas & Textiles Personalizados',
        description: 'Impresión y diseño de camisetas, buzos, uniformes para empresas, eventos, escuelas y marcas con estampados duraderos de alta definición.',
        image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=600&h=400',
        tag: 'Más Solicitado'
      },
      {
        id: 'lp-p2',
        name: 'Tazas, Vasos & Termos Personalizados',
        description: 'Sublimación y personalización de tazas cerámicas, termos de acero y botellas para souvenirs, regalos corporativos y eventos especiales.',
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600&h=400',
        tag: 'Regalo Ideal'
      },
      {
        id: 'lp-p3',
        name: 'Stickers & Etiquetas en Vinilo Troquelado',
        description: 'Stickers resistentes al agua y etiquetas adhesivas con corte de precisión para packaging comercial, marcas y personalización de productos.',
        image: 'https://images.unsplash.com/photo-1572375992501-4b0892d50c69?auto=format&fit=crop&q=80&w=600&h=400',
        tag: 'Packaging & Marcas'
      },
      {
        id: 'lp-p4',
        name: 'Banners, Cartelería & Artículos Promocionales',
        description: 'Impresión de banners de gran formato, roll-ups para ferias, bolsos tote estampados y artículos publicitarios para impulsar tu negocio.',
        image: 'https://images.unsplash.com/photo-1503694978374-8a2fa686963a?auto=format&fit=crop&q=80&w=600&h=400',
        tag: 'Eventos & Negocios'
      }
    ],
    reviews: [],
    faqs: [
      {
        question: '¿Tienen pedido mínimo para productos personalizados?',
        answer: '¡No! Trabajamos tanto por unidad para regalos y ocasiones especiales como por volumen para empresas, escuelas, eventos y equipos deportivos.'
      },
      {
        question: '¿Cómo les envío mi diseño o logotipo?',
        answer: 'Puedes enviarnos tu archivo en formato PDF, PNG, AI, PSD o JPG de alta resolución por WhatsApp al (407) 728-3466 o por email a luluprintusa@gmail.com. ¡Si no tienes diseño listo, te ayudamos a crearlo!'
      },
      {
        question: '¿Hacen entregas locales en Orlando o envíos?',
        answer: 'Sí, coordinamos entregas locales en Orlando y zonas cercanas, y realizamos envíos seguros a toda Florida y Estados Unidos.'
      }
    ]
  },
  {
    id: 'jeanycake',
    name: 'Jean Yuret Tovar',
    businessName: 'Jeanycake',
    category: 'Pastelería',
    slogan: 'Yo no solo horneo postres… ¡Endulzo memorias!',
    welcomeTitle: 'Bienvenidos a Jeanycake',
    welcomeQuote: 'Repostería artesanal formada en Brasil y horneada con amor en Orlando para celebrar, agradecer y compartir.',
    soundTheme: 'sweet-chime',
    description: 'Repostería artesanal formada en Brasil y creada en Orlando: pasteles personalizados para bodas y celebraciones, Caserinhos, Festival de Porciones y formación CAPAS.',
    fullBio: 'Soy venezolana, contadora de profesión y repostera por vocación. Me formé en repostería artesanal en Brasil y actualmente desarrollo mi emprendimiento en Orlando, Florida.\n\nJeanycake nace de mi pasión por los detalles, la hospitalidad y la posibilidad de expresar amor a través de la repostería. Me encanta crear postres que se vean especiales, pero que al probarlos te hagan sentir como en casa. Elaboro productos artesanales pensados para celebrar, regalar, agradecer y compartir, cuidando tanto el sabor como la estética y la experiencia de quien los recibe.\n\nTambién comparto mis conocimientos y experiencia a través de proyectos educativos, con el propósito de inspirar a otras mujeres a descubrir nuevas posibilidades en la repostería y convertir sus habilidades en oportunidades de crecimiento.',
    avatar: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_3.32.29_PM__4__b382330d.jpeg',
    avatarPos: 'object-[center_18%]',
    coverImage: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_3.32.24_PM_1a51aca5.jpeg',
    location: 'Orlando, Florida',
    rating: 0,
    reviewsCount: 0,
    status: 'online',
    isPremium: true,
    phone: '+17866728320',
    instagram: '@jeanycake',
    email: '',
    catalogUrl: 'https://linktr.ee/postresjeanycake?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAb21jcAWFVTNleHRuA2FlbQIxMQBwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp5gbEiQvyF5uBpWVZiG3fsTIaLi-WHwyJxzJhhZBxAXmoX_QfPl9A1dcR2KK_aem_47MHuitwaVd98S8qcba3QQ',
    galleryImages: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_3.32.21_PM_fce6316d.jpeg',
        alt: 'Jean Yuret Tovar presentando pastel artesanal floral para celebración'
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_3.32.29_PM_67a7c6ea.jpeg',
        alt: 'Caja degustación de Mini Caserinhos artesanales Jeanycake'
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_3.32.12_PM_63aed8a7.jpeg',
        alt: 'Pastel artesanal decorado con frambuesas frescas y flores naturales'
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_3.32.14_PM__1__351e4436.jpeg',
        alt: 'Pastel personalizado de diseño artístico con flores frescas'
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_3.32.21_PM__2__4ce1205c.jpeg',
        alt: 'Caserinho de chocolate con ganache blanco, frutos rojos y macaron'
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_3.32.29_PM__2__622b2f6f.jpeg',
        alt: 'Jean Yuret Tovar en su taller creativo Jeanycake'
      }
    ],
    products: [
      {
        id: 'jc-p1',
        name: 'Pasteles Artesanales y Personalizados (Celebraciones & Bodas)',
        description: 'Diseños exclusivos para bodas, cumpleaños y celebraciones especiales, combinando estética delicada, flores naturales y bizcochos caseros irresistibles.',
        image: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_3.32.14_PM__4__ab6fe4b1.jpeg',
        tag: 'Bodas & Eventos'
      },
      {
        id: 'jc-p2',
        name: 'Caserinhos — Pasteles Caseros con Presentación Especial',
        description: 'Nuestros icónicos pasteles caseros de inspiración brasileña bañados en coberturas cremosas de dulce de leche, chocolate, frutos rojos o brigadier con decoración gourmet.',
        image: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_3.32.28_PM_7befbb18.jpeg',
        tag: 'Especialidad Jeanycake'
      },
      {
        id: 'jc-p3',
        name: 'Festival de Porciones — Experiencia de Degustación',
        description: 'Una experiencia única para probar diferentes sabores, rellenos y combinaciones en porciones generosas presentadas para compartir, celebrar o elegir tu sabor favorito.',
        image: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_3.32.13_PM_c23d70d2.jpeg',
        tag: 'Degustación Única'
      },
      {
        id: 'jc-p4',
        name: 'Regalos Corporativos y Detalles para Ocasiones Especiales',
        description: 'Cajitas individuales con lazo de satín y presentación personalizada para agradecer a clientes, equipos de trabajo o sorprender a invitados en bodas y eventos.',
        image: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_3.32.13_PM__3__2b1b00a9.jpeg',
        tag: 'Regalos & Corporativo'
      },
      {
        id: 'jc-p5',
        name: 'Formación en Repostería y Emprendimiento — Método CAPAS',
        description: 'Programa educativo creado para guiar a mujeres que desean dominar técnicas de repostería artesanal y transformar su talento en un negocio rentable con propósito.',
        image: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_3.32.29_PM__3__a09a4439.jpeg',
        tag: 'Educación & Mentoría'
      }
    ],
    reviews: [],
    faqs: [
      {
        question: '¿Dónde puedo ver el catálogo completo, sabores y precios actualizados?',
        answer: 'Puedes consultar nuestro catálogo completo, sabores disponibles, precios actualizados y redes oficiales directamente desde el enlace oficial de Jeanycake (Linktree) en este perfil o escribiéndonos por WhatsApp al +1 (786) 672-8320.'
      },
      {
        question: '¿Con cuánta anticipación debo reservar un pastel personalizado o boda?',
        answer: 'Para pasteles personalizados de celebración y bodas recomendamos reservar con al menos 2 semanas de anticipación (y 1 a 2 meses para bodas), mientras que nuestros Caserinhos y Festival de Porciones tienen disponibilidad según agenda semanal.'
      },
      {
        question: '¿De qué trata el método educativo CAPAS?',
        answer: 'CAPAS es mi método de formación en repostería y emprendimiento donde acompaño a mujeres a desarrollar técnica artesanal, presentación de alto valor y mentalidad de negocio para crecer desde su cocina.'
      }
    ]
  },
  {
    id: 'aromystic',
    name: 'Alexi Bula',
    businessName: 'Aromystic',
    category: 'Aromaterapia & Bienestar',
    slogan: 'Natural and essential',
    welcomeTitle: 'Bienvenidos a Aromystic',
    welcomeQuote: 'Natural and essential · Experiencias sensoriales con velas artesanales de soya, jabones y talleres de bienestar.',
    soundTheme: 'ocean',
    description: 'Experiencias sensoriales a través de velas artesanales de soya, jabones hechos a mano y talleres creativos para celebraciones, eventos corporativos y comunidad.',
    fullBio: 'Aromystic es un emprendimiento dedicado a crear experiencias sensoriales a través de velas artesanales y jabones elaborados con amor, creatividad y dedicación. Más que ofrecer productos, busca despertar emociones, conectar con el bienestar y convertir pequeños momentos cotidianos en experiencias especiales.\n\nA través de sus productos y talleres creativos, Aromystic promueve el arte de crear con las manos, la conexión con uno mismo y el compartir en comunidad. Cada creación lleva una esencia especial, inspirada en la belleza de lo natural y en el valor de los pequeños detalles.',
    avatar: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.12.31_AM_1c0c7118.jpeg',
    avatarPos: 'object-[center_18%]',
    coverImage: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.14.09_AM__4__16ca85b8.jpeg',
    location: 'Orlando, Florida',
    rating: 0,
    reviewsCount: 0,
    status: 'online',
    isPremium: true,
    phone: '+14072567877',
    instagram: '@aro.mystic',
    email: '',
    galleryImages: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.14.09_AM__4__16ca85b8.jpeg',
        alt: 'Velas 100% cera de soya Aromystic Fresh Aura, Citrus Glow, Boreal Aura y Cocoa Bliss'
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.14.09_AM__2__17490d64.jpeg',
        alt: 'Cajas de regalo con velas florales esculpidas y velas botánicas Aromystic'
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.14.09_AM__1__5ca2b130.jpeg',
        alt: 'Frascos decorativos Aromystic Natural and Essential con tapa de cristal'
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.14.09_AM_4560d809.jpeg',
        alt: 'Jabones artesanales Aromystic hechos a mano y edición de temporada'
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.12.31_AM_1c0c7118.jpeg',
        alt: 'Alexi Bula, fundadora y creadora de Aromystic'
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.02.03_AM_5778d055.jpeg',
        alt: 'Logo oficial Aromystic Natural and Essential'
      }
    ],
    products: [
      {
        id: 'am-wax-candles',
        name: 'Velas 100% Cera de Soya (10 oz / 280 g)',
        description: 'Colección en envase de vidrio con tapa de bambú en aromas Fresh Aura, Citrus Glow, Boreal Aura y Cocoa Bliss, acompañadas de mini frasquitos aromáticos.',
        image: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.14.09_AM__4__16ca85b8.jpeg',
        tag: 'Natural and Essential'
      },
      {
        id: 'am-floral-candles',
        name: 'Cajas de Velas Florales Esculpidas & Botánicas',
        description: 'Sets de regalo de 4 velas esculpidas en forma de rosas y flores botánicas, cajitas kraft de obsequio y velitas decoradas con pétalos naturales.',
        image: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.14.09_AM__2__17490d64.jpeg',
        tag: 'Regalos Artesanales'
      },
      {
        id: 'am-soaps-salts',
        name: 'Jabones Artesanales & Ediciones de Temporada',
        description: 'Jabones elaborados a mano con diseños especiales (como edición copo de nieve), bolsitas tejidas para el cuidado personal y presentaciones listas para regalar.',
        image: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.14.09_AM_4560d809.jpeg',
        tag: 'Hecho a Mano'
      },
      {
        id: 'am-wax-workshops',
        name: 'Talleres Creativos & Detalles para Eventos',
        description: 'Experiencias guiadas para crear con las manos en cumpleaños, eventos corporativos y cooperación con entidades, además de frascos decorativos con tapa de cristal para obsequiar.',
        image: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.14.09_AM__1__5ca2b130.jpeg',
        tag: 'Talleres & Eventos'
      }
    ],
    reviews: [],
    faqs: [
      {
        question: '¿Cómo puedo contratar un taller creativo para cumpleaños o evento corporativo?',
        answer: 'Escríbenos directamente por WhatsApp al (407) 256-7877 o por Instagram @aro.mystic indicando la fecha, cantidad de participantes y ocasión para enviarte nuestra propuesta personalizada.'
      },
      {
        question: '¿Trabajan en cooperación con entidades o grupos comunitarios?',
        answer: 'Sí, colaboramos con entidades, organizaciones y grupos comunitarios diseñando talleres creativos que fomentan el bienestar, la creatividad manual y la conexión entre participantes.'
      },
      {
        question: '¿De qué material están hechas las velas y jabones?',
        answer: 'Trabajamos con cera de soya 100% natural, esencias cuidadosamente seleccionadas e ingredientes artesanales pensados para ofrecer una experiencia sensorial limpia y armoniosa.'
      }
    ]
  },
  {
    id: 'metodo-rise',
    name: 'Alejandra Méndez',
    businessName: 'Método R.I.S.E. by Alejandra Méndez',
    category: 'Educación & Mentoría',
    slogan: 'No es suerte, es método.',
    welcomeTitle: 'Bienvenidos al Método R.I.S.E.',
    welcomeQuote: 'No es suerte, es método. Reconocer, Identificar, Sistematizar y Expandir para transformar tu talento en empresa.',
    soundTheme: 'sunrise',
    description: 'Metodología integral de transformación profesional y empresarial: mentorías, liderazgo, marca personal, IA, educación financiera y libro en Amazon. Modalidad presencial y virtual.',
    fullBio: 'El Método R.I.S.E. es una metodología integral de transformación profesional y empresarial creada por Alejandra Méndez —empresaria, autora, educadora internacional y CEO de MA Fashion LLC con más de 25 años de trayectoria— para ayudar a profesionales, emprendedores y empresarios a transformar su talento y conocimiento en negocios organizados, rentables y sostenibles, integrando diagnóstico, planificación estratégica, liderazgo, inteligencia artificial, marketing y educación financiera.\n\nLos cuatro pilares del Método R.I.S.E.:\n• R – Reconocer: Comprender tu realidad actual, tus capacidades y tu propósito.\n• I – Identificar: Detectar oportunidades, fortalezas, limitaciones y áreas de transformación.\n• S – Sistematizar: Organizar procesos, recursos, finanzas y estrategias empresariales.\n• E – Expandir: Potenciar tu marca, liderazgo, rentabilidad e impacto de manera sostenible.\n\nSobre su creadora:\nAlejandra Méndez es empresaria venezolana, licenciada en Relaciones Públicas, educadora internacional, especialista en cosmetología capilar, autora y fundadora de la comunidad Entre Nosotras – Mujeres de Élite. Ha desarrollado su trayectoria profesional en Venezuela, Argentina, Brasil y Estados Unidos, convirtiendo su experiencia en una metodología práctica para impulsar a otros profesionales y emprendedores.\n\nLibro «No es suerte, es método»:\nObra de Alejandra Méndez disponible en Amazon que reúne experiencias, conocimientos y herramientas prácticas para transformar el talento en resultados mediante el propósito, la disciplina, la estrategia y la estructura.\n\nModalidad presencial y virtual desde Orlando, Florida, Estados Unidos, con alcance internacional.\n\n«El talento te permite comenzar, pero el método, la estructura y la estrategia te permiten crecer, expandirte y construir un legado.»',
    avatar: LOCAL_IMAGES.alejandraPortrait,
    avatarPos: 'object-[center_12%]',
    coverImage: LOCAL_IMAGES.community,
    location: 'Orlando, Florida, Estados Unidos · Alcance Internacional',
    rating: 0,
    reviewsCount: 0,
    status: 'online',
    isPremium: true,
    phone: '+17869618458',
    instagram: '@alejandrasstudio',
    email: '',
    externalLinks: [
      { label: 'Web del Método R.I.S.E.', url: 'https://metodorise.vercel.app/' },
      { label: 'Web Alejandra Méndez', url: 'https://alejandrastudios.com/' },
      { label: 'Libro en Amazon', url: 'https://www.amazon.com/dp/B0HFKQPX46' }
    ],
    products: [
      {
        id: 'rise-p1',
        name: 'Mentorías Profesionales y Empresariales',
        description: 'Acompañamiento personalizado para diagnosticar tu situación actual, ordenar tu modelo de negocio y trazar un plan de acción con los pilares Reconocer, Identificar, Sistematizar y Expandir.',
        image: LOCAL_IMAGES.directory,
        tag: 'Presencial & Virtual'
      },
      {
        id: 'rise-p2',
        name: 'Masterclasses, Conferencias y Talleres',
        description: 'Formación presencial y virtual de alcance internacional enfocada en liderazgo, transformación profesional, mentalidad estratégica y desarrollo de equipos.',
        image: LOCAL_IMAGES.community,
        tag: 'Alcance Internacional'
      },
      {
        id: 'rise-p3',
        name: 'Marca Personal, Marketing e IA Aplicada',
        description: 'Desarrollo y posicionamiento de marca personal junto a herramientas de inteligencia artificial aplicada a los negocios para escalar visibilidad, ventas y rentabilidad.',
        image: LOCAL_IMAGES.events,
        tag: 'Estrategia & IA'
      },
      {
        id: 'rise-p4',
        name: 'Organización Empresarial y Educación Financiera',
        description: 'Sistematización de procesos, administración de recursos, control financiero y estrategias de crecimiento sostenible para convertir el talento en empresa.',
        image: LOCAL_IMAGES.offers,
        tag: 'Sistematización'
      },
      {
        id: 'rise-p5',
        name: 'Formación Especializada para la Industria de la Belleza',
        description: 'Capacitación integral para estilistas y profesionales de la belleza que desean profesionalizar su estructura, elevar el valor de sus servicios y liderar salones rentables.',
        image: LOCAL_IMAGES.hairBalayage,
        tag: 'Especialidad Belleza'
      },
      {
        id: 'rise-p6',
        name: 'Libro: «No es suerte, es método»',
        description: 'Obra de Alejandra Méndez con experiencias y herramientas prácticas para transformar el talento en resultados mediante propósito, disciplina, estrategia y estructura.',
        image: LOCAL_IMAGES.alejandraPortrait,
        tag: 'Disponible en Amazon',
        actionUrl: 'https://www.amazon.com/dp/B0HFKQPX46',
        actionLabel: 'Libro en Amazon'
      }
    ],
    reviews: [],
    faqs: [
      {
        question: '¿En qué consisten los cuatro pilares del Método R.I.S.E.?',
        answer: 'R – Reconocer (comprender tu realidad actual, capacidades y propósito); I – Identificar (detectar oportunidades, fortalezas, limitaciones y áreas de transformación); S – Sistematizar (organizar procesos, recursos, finanzas y estrategias empresariales); y E – Expandir (potenciar tu marca, liderazgo, rentabilidad e impacto de manera sostenible).'
      },
      {
        question: '¿Qué modalidad y alcance tienen las mentorías y formaciones?',
        answer: 'Las mentorías, masterclasses, conferencias y talleres del Método R.I.S.E. se ofrecen en modalidad presencial desde Orlando, Florida, y en modalidad virtual con alcance internacional.'
      },
      {
        question: '¿Dónde puedo adquirir el libro «No es suerte, es método» y acceder a los sitios oficiales?',
        answer: 'El libro está disponible en Amazon (amazon.com/dp/B0HFKQPX46). También puedes visitar la web oficial del Método R.I.S.E. (metodorise.vercel.app), el sitio profesional de Alejandra Méndez (alejandrastudios.com) o escribirnos directamente por WhatsApp al +1 (786) 961-8458.'
      }
    ]
  }
];

export const FALLBACK_CHAT_RESPONSES: Record<string, string[]> = {
  'alejandra-mendez': [
    "¡Hola! Bienvenida a Alejandrastudios ✨ ¿Qué servicio te gustaría realizarte hoy?",
    "Especialmente en Lake Nona realizo trabajos de coloración avanzada y balayage espectaculares cuidando tu salud capilar. ¿Querés reservar un turno de diagnóstico gratuito?",
    "Los tratamientos de nutrición intensiva son ideales para revivir cabellos secos o maltratados. Contame un poco cómo está tu cabello."
  ],
  'lulu-print': [
    "¡Hola! Bienvenida a Lulu Print ✨ ¿Qué tipo de producto o diseño personalizado te gustaría realizar hoy?",
    "Hacemos realidad tus ideas en camisetas, tazas, termos, stickers, packaging, uniformes y banners con la más alta calidad de estampado. ¿Es para un evento, negocio o uso personal?",
    "¡Escríbenos directamente a nuestro WhatsApp (407) 728-3466 para cotizar tu proyecto de inmediato!"
  ],
  'jeanycake': [
    "¡Hola! Qué alegría recibirte en Jeanycake 🍰 Yo no solo horneo postres… ¡Endulzo memorias! ¿Buscas un pastel personalizado, Caserinhos, Festival de Porciones o información sobre formación CAPAS?",
    "En nuestro catálogo oficial (Linktree) tienes todos los sabores, presentaciones y precios actualizados, y por WhatsApp al +1 (786) 672-8320 coordinamos tu pedido personalizado en Orlando.",
    "También ofrecemos cajas de regalos corporativos y detalles especiales para eventos y bodas. ¿Para qué ocasión especial te gustaría cotizar?"
  ],
  'aromystic': [
    "¡Hola! Bienvenida a Aromystic · Natural and essential 🕯️ Soy Alexi Bula. ¿Te gustaría cotizar un taller creativo, velas de soya 100% o detalles artesanales para tu evento?",
    "Realizamos talleres creativos para cumpleaños, eventos corporativos y cooperación con entidades, además de velas y jabones artesanales pensados para conectar con el bienestar.",
    "Escríbenos directo al WhatsApp (407) 256-7877 o por Instagram @aro.mystic para diseñar tu experiencia sensorial."
  ],
  'metodo-rise': [
    "¡Hola! Bienvenida al Método R.I.S.E. by Alejandra Méndez ✨ No es suerte, es método. ¿Te gustaría conocer nuestras mentorías, talleres, formación para la industria de la belleza o el libro «No es suerte, es método»?",
    "Trabajamos con los cuatro pilares: Reconocer, Identificar, Sistematizar y Expandir, en modalidad presencial desde Orlando y virtual con alcance internacional.",
    "Puedes explorar la web oficial en metodorise.vercel.app, adquirir el libro en Amazon o escribirnos por WhatsApp al +1 (786) 961-8458."
  ]
};
