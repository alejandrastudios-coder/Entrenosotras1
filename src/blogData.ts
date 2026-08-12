/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface BlogComment {
  id: string;
  author: string;
  avatar: string;
  comment: string;
  date: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string[];
  category: string;
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  date: string;
  readTime: string;
  featuredImage: string;
  imagePos?: string;
  isFeatured?: boolean;
  tags: string[];
  reactions: {
    inspires: number;
    bravo: number;
    useful: number;
    fire: number;
  };
  comments: BlogComment[];
}

export const BLOG_CATEGORIES = [
  'Todos',
  'Emprendimiento',
  'Finanzas',
  'Liderazgo',
  'Belleza',
  'Salud',
  'Crecimiento personal',
  'Fe',
  'Marketing',
  'Eventos',
  'Comunidad'
] as const;

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-metodo-rise',
    title: '¿Por qué algunas personas avanzan... mientras otras sienten que siempre vuelven al mismo lugar?',
    slug: 'por-que-algunas-personas-avanzan-metodo-rise',
    excerpt: '¿Sientes que trabajas mucho, pero no avanzas como esperabas? Descubre por qué el verdadero cambio no comienza con hacer más, sino con conocerte mejor. Este es el primer paso para transformar tu vida con el Método R.I.S.E.',
    content: [
      'El verdadero cambio no comienza cuando tienes más dinero, más tiempo o más oportunidades. Comienza cuando decides mirar hacia adentro.',
      '¿Cuántas veces has sentido que estás trabajando muchísimo y, aun así, no avanzas como esperabas? Tal vez has tomado cursos, leído libros, escuchado conferencias y hecho listas de metas para empezar "el lunes". Y, sin embargo, unos meses después, vuelves exactamente al mismo punto. No porque te falte talento ni porque no seas capaz, sino porque nadie nos enseñó que el crecimiento tiene un orden.',
      'Vivimos en una sociedad que nos impulsa a correr constantemente. Queremos resultados rápidos, vender más, emprender, crecer profesionalmente y ser mejores madres, líderes o parejas. Pero rara vez nos detenemos a hacernos una pregunta mucho más importante: ¿Estoy construyendo mi vida sobre una base sólida o simplemente estoy apagando incendios todos los días?',
      'Ese fue precisamente el punto de partida que dio origen al Método R.I.S.E. No nació de una teoría escrita detrás de un escritorio; nació de años de experiencia trabajando con personas que tenían un enorme potencial, pero que no lograban convertir ese potencial en resultados sostenibles.',
      'Con el tiempo descubrí un patrón: La mayoría de las personas no fracasa por falta de conocimientos. Fracasa porque intenta crecer sin conocerse. Es como construir un edificio de veinte pisos sobre arena. Puede verse hermoso por fuera, pero tarde o temprano aparecen las grietas.',
      'El éxito verdadero comienza con una conversación contigo misma. Vivimos pendientes de lo que hacen los demás, nos comparamos, seguimos tendencias y buscamos fórmulas mágicas. Pero pocas veces hacemos silencio para escuchar nuestra propia voz: ¿Qué quiero realmente? ¿Qué me está deteniendo? ¿Qué historia sigo contándome todos los días?',
      'Muchas veces el mayor obstáculo no está afuera; está en las creencias que repetimos sin cuestionarlas: "Ya es muy tarde", "No soy suficiente", "Otros tienen más oportunidades", "Yo no nací para eso". Sin darnos cuenta, esas frases terminan convirtiéndose en nuestra realidad.',
      'El crecimiento no ocurre por accidente. Observa la naturaleza: un árbol no comienza dando frutos. Primero desarrolla raíces, después fortalece su tronco, más tarde aparecen las ramas y finalmente llegan los frutos. Intentar obtener resultados sin fortalecer las raíces es exigirle al árbol que produzca antes de estar preparado.',
      'Las personas no somos diferentes. Queremos resultados visibles mientras descuidamos nuestro desarrollo interior. Y cuando las cosas no funcionan, pensamos que el problema está en el negocio, en el trabajo o en las circunstancias, cuando muchas veces el verdadero cambio comienza dentro de nosotras.',
      'Una pregunta que puede cambiar tu vida: Si hoy tuvieras que describir quién eres, sin mencionar tu profesión, tu empresa, tu familia ni tus logros... ¿Qué responderías? Tómate un momento, respira y escribe tres palabras. Ahora pregúntate: ¿Esas tres palabras describen realmente a la persona que quieres ser? Si la respuesta es no, ya diste el primer paso, porque nadie puede transformar aquello que se niega a reconocer.',
      'El Método R.I.S.E. no busca crear personas perfectas; busca formar personas conscientes. Porque cuando una persona desarrolla claridad, también desarrolla confianza. Y cuando desarrolla confianza, comienza a tomar decisiones diferentes. Y cuando cambia sus decisiones... su vida inevitablemente cambia. No se trata de convertirte en alguien distinto, sino de descubrir la mejor versión de quien siempre has sido.',
      'Una pequeña acción para hoy: Antes de terminar este artículo, toma una hoja de papel y escribe dos columnas. En la primera responde: ¿Qué versión de mí estoy alimentando todos los días? En la segunda escribe: ¿Qué versión de mí quiero construir durante el próximo año? No busques respuestas perfectas, busca respuestas honestas.',
      'Una frase para recordar: "No cambiamos cuando aprendemos más. Cambiamos cuando decidimos mirar hacia adentro con honestidad." Guárdala, compártela y vuelve a leerla dentro de unos días.',
      'Este es solo el comienzo. Durante las próximas semanas iniciaremos un recorrido por cada etapa del Método R.I.S.E. Descubrirás por qué reconocer quién eres puede ser el mayor acto de liderazgo de tu vida, cómo identificar los patrones que frenan tu crecimiento, de qué manera convertir tus fortalezas en un sistema y cómo expandir tu impacto. ¡Bienvenida a este camino y al Método R.I.S.E.!'
    ],
    category: 'Crecimiento personal',
    authorName: 'Alejandra Méndez',
    authorRole: 'Fundadora & Creadora del Método R.I.S.E.',
    authorAvatar: 'https://i.ibb.co/1fQwBH1c/Screenshot-2026-06-24-163407.png',
    date: '5 de Agosto, 2026',
    readTime: '5 min',
    featuredImage: 'https://i.ibb.co/35zYgM5D/Improve-image-details-2-K-202608051350.jpg',
    imagePos: 'object-[center_20%]',
    isFeatured: true,
    tags: ['Método RISE', 'Desarrollo Personal', 'Liderazgo', 'Crecimiento', 'Metas'],
    reactions: {
      inspires: 56,
      bravo: 48,
      useful: 62,
      fire: 41
    },
    comments: [
      {
        id: 'c-201',
        author: 'María Elena Ramos',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120&h=120',
        comment: '¡Impactante artículo Alejandra! Justo lo que necesitaba leer hoy. Esas 3 preguntas me hicieron reflexionar profundamente sobre el Método R.I.S.E.',
        date: 'Hace 1 hora'
      }
    ]
  },
  {
    id: 'post-balayage',
    title: 'El secreto del Balayage y Morena Iluminada: Salud capilar antes de la tendencia',
    slug: 'secreto-balayage-morena-iluminada-salud-capilar',
    excerpt: 'Descubre por qué un diagnóstico personalizado de hebra y el uso de protectores térmicos son la clave para lograr reflejos radiantes sin sacrificar el brillo ni la resistencia natural de tu cabello.',
    content: [
      'El cabello iluminado se ha consolidado como una de las opciones más solicitadas y admiradas en la actualidad. Las técnicas de degradado natural, como el Balayage y el afamado concepto de Morena Iluminada, aportan luz, dimensión y dinamismo al rostro sin la necesidad de retocar la raíz de manera mensual.',
      'Sin embargo, conseguir ese tono avellana, miel o dorado radiante requiere un proceso químico delicado y meticuloso. El verdadero secreto para lucir un trabajo de color espectacular no reside únicamente en la técnica de decoloración, sino en cuidar la salud y la integridad de la fibra capilar desde el minuto cero.',
      '1. Diagnóstico de Hebra y Prueba de Mecha Obligatoria: Antes de aplicar cualquier aclarante, es imprescindible realizar una evaluación del historial del cabello. Si la hebra se encuentra frágil o sensibilizada por procesos térmicos o químicos anteriores, el primer paso inteligente es realizar un tratamiento de reconstrucción ácida y nutrición previa.',
      '2. Tecnología de Protección Durante el Aclarado: Trabajar con aditivos protectores de enlaces (Plex) durante la decoloración permite aclarar progresivamente la melanina natural del cabello manteniendo la flexibilidad de la hebra y reduciendo el rompimiento.',
      '3. Matización y Sellado de Cutícula: La elección del tonalizante no solo define el reflejo perfecto, sino que repone aminoácidos y sella la cutícula capilar para fijar los pigmentos y devolver el brillo de espejo.',
      '4. Cuidados Esenciales en Casa: Un Balayage fabuloso se mantiene hermoso con una rutina en casa constante. Recomendamos utilizar champú libre de sulfatos, mascarillas ricas en aceites naturales una vez por semana y, sin excepción, protector térmico antes del uso de secadores o planchas.',
      'Recuerda: Un acabado verdaderamente deslumbrante es la combinación perfecta entre un color vibrante, elasticidad natural, movimiento orgánico y nutrición profunda.'
    ],
    category: 'Belleza',
    authorName: 'Alejandra Méndez',
    authorRole: 'Fundadora & Estilista Líder',
    authorAvatar: 'https://i.ibb.co/1fQwBH1c/Screenshot-2026-06-24-163407.png',
    date: '20 de Julio, 2026',
    readTime: '3 min',
    featuredImage: 'https://i.ibb.co/9mykSwvD/morena-iluminada-despues.jpg',
    isFeatured: true,
    tags: ['Belleza', 'Cuidado Capilar', 'Estilismo', 'Balayage', 'Morena Iluminada', 'Salud Capilar'],
    reactions: {
      inspires: 42,
      bravo: 35,
      useful: 58,
      fire: 31
    },
    comments: [
      {
        id: 'c-101',
        author: 'Valeria Mendoza',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120&h=120',
        comment: '¡Me encantó este artículo! La prueba de mecha marca toda la diferencia. Alejandra me hizo mi Morena Iluminada y mi cabello está más suave y brillante que nunca.',
        date: 'Hace 3 días'
      },
      {
        id: 'c-102',
        author: 'Carolina Rivas',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120&h=120',
        comment: 'Excelente explicación sobre el uso de protector térmico. A veces descuidamos el mantenimiento en casa.',
        date: 'Ayer'
      }
    ]
  }
];
