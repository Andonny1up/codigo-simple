import type { SiteConfig } from '@/types/site'

export const siteConfig: SiteConfig = {
  brand: {
    name: 'codigosimple.dev',
    displayName: 'CodigoSimple.dev',
    copyrightYear: 2026,
    technicalProfileUrl: 'https://andoni.codigosimple.dev',
    technicalProfileLabel: 'andoni.codigosimple.dev',
  },
  contact: {
    whatsappNumberDisplay: '+591 60201706',
    whatsappBaseUrl: 'https://wa.me/59160201706',
    defaultMessage:
      'Hola CodigoSimple.dev, me gustaría solicitar una cotización personalizada para un proyecto web o sistema.',
    floatingMessage:
      'Hola CodigoSimple.dev, quiero consultar sobre el desarrollo de un proyecto para mi negocio.',
    portfolioDemoMessage:
      'Hola CodigoSimple.dev, vi su portafolio y me gustaría pedir demos o ejemplos orientados a mi rubro.',
    finalCtaMessage:
      'Hola CodigoSimple.dev, estoy listo para profesionalizar la presencia digital de mi negocio y quiero cotizar mi proyecto.',
  },
  navigation: [
    { label: 'Servicios', href: '#servicios' },
    { label: 'Portafolio', href: '#portafolio' },
    { label: 'Productos', href: '#productos' },
    { label: 'Proceso', href: '#proceso' },
    { label: 'FAQ', href: '#faq' },
  ],
  hero: {
    badge: 'Desarrollo Web y Software · Bolivia y Remoto',
    titleLead: 'Tu negocio necesita',
    titlePrefix: 'una página web ',
    titleHighlight: 'profesional y rápida',
    subtitle:
      'Diseñamos sitios web comerciales de alta velocidad y sistemas a medida enfocados en atraer clientes desde redes sociales y Google directo a tu WhatsApp.',
    primaryCta: 'Cotizar mi proyecto por WhatsApp',
    secondaryCta: 'Ver portafolio',
    secondaryCtaHref: '#portafolio',
    trustPoints: [
      'Diseño adaptado a celular y PC',
      'Velocidad optimizada y SSL',
      'Atención directa en Bolivia y remoto',
    ],
  },
  services: {
    eyebrow: 'Servicios',
    title: 'Soluciones digitales diseñadas para generar resultados reales',
    subtitle:
      'Cada proyecto se cotiza a medida según los objetivos de tu negocio, sin plantillas genéricas ni costos ocultos.',
    items: [
      {
        id: 'paginas-web-comerciales',
        number: '01',
        title: 'Páginas Web Comerciales y Catálogos',
        description:
          'Sitios rápidos adaptados a celular y PC, catálogo de productos/servicios, mapa de ubicación y botón directo a WhatsApp. Ideal para negocios que buscan presencia inmediata.',
        highlights: [
          'Experiencia mobile-first de carga veloz',
          'Catálogo estructurado de productos o servicios',
          'Ubicación en mapa y contacto directo a WhatsApp',
        ],
        icon: 'globe',
        whatsappMessage:
          'Hola CodigoSimple.dev, me interesa cotizar una Página Web Comercial o Catálogo para mi negocio.',
      },
      {
        id: 'sistemas-web-medida',
        number: '02',
        title: 'Sistemas Web a Medida',
        description:
          'Desarrollo Full Stack de plataformas administrativas, paneles de control, integraciones de pagos y automatizaciones según el flujo de cada empresa.',
        highlights: [
          'Arquitectura escalable y control de roles',
          'Integraciones de pagos QR, APIs y notificaciones',
          'Paneles operativos adaptados a tus procesos',
        ],
        icon: 'layers',
        whatsappMessage:
          'Hola CodigoSimple.dev, quiero solicitar una cotización para desarrollar un Sistema Web a Medida.',
      },
      {
        id: 'publicacion-rendimiento-soporte',
        number: '03',
        title: 'Publicación, Rendimiento y Soporte',
        description:
          'Despliegue profesional con certificado SSL, optimización de velocidad y acompañamiento técnico continuo.',
        highlights: [
          'Configuración de dominio, servidor y SSL activo',
          'Optimización de rendimiento y SEO técnico',
          'Mantenimiento evolutivo y soporte directo',
        ],
        icon: 'shield',
        whatsappMessage:
          'Hola CodigoSimple.dev, necesito cotizar Publicación, Optimización de Rendimiento o Soporte técnico para mi web.',
      },
    ],
  },
  portfolio: {
    eyebrow: 'Portafolio',
    title: 'Algunos de nuestros trabajos',
    subtitle:
      'Sitios web comerciales y plataformas digitales diseñadas para atraer clientes y facilitar la operación de cada negocio.',
    categories: ['Todos', 'Sitios Comerciales', 'Plataformas Web'],
    projects: [
      {
        id: 'deibybarber',
        title: 'DeibyBarber.com',
        rubro: 'Barbería y Servicios',
        category: 'Sitios Comerciales',
        domainLabel: 'deibybarber.com',
        description:
          'Sitio web comercial orientado a proyectar una identidad visual moderna y profesional, preparado para que el propio negocio administre sus contenidos de forma autónoma sin perder velocidad ni estilo.',
        deliverables: [
          'Diseño comercial adaptable a celular y escritorio',
          'Gestión autónoma de contenidos e información del negocio',
          'Enfoque claro en presentación de marca y captación local',
        ],
        imageUrl: 'https://i.imgur.com/qKkTtrl.jpeg',
        liveUrl: 'https://deibybarber.com/',
        quoteMessage:
          'Hola CodigoSimple.dev, vi el proyecto de DeibyBarber.com y me gustaría cotizar un sitio web comercial similar para mi negocio.',
      },
      {
        id: 'anunciosbo',
        title: 'AnunciosBo.com',
        rubro: 'Portal de Clasificados · Bolivia',
        category: 'Plataformas Web',
        domainLabel: 'anunciosbo.com',
        description:
          'Portal web de anuncios clasificados enfocado en el mercado boliviano, diseñado para publicar, buscar y explorar ofertas de forma ágil desde celular o computadora con contacto directo entre usuarios.',
        deliverables: [
          'Publicación y búsqueda organizada por categorías y rubros',
          'Navegación rápida optimizada para usuarios en celular',
          'Contacto directo entre anunciantes e interesados',
        ],
        imageUrl: 'https://i.imgur.com/yhSAQRS.jpeg',
        liveUrl: 'https://anunciosbo.com/',
        quoteMessage:
          'Hola CodigoSimple.dev, vi AnunciosBo.com y me gustaría cotizar un portal web o catálogo interactivo similar.',
      },
      {
        id: 'simple-inventory',
        title: 'Simple Inventory',
        rubro: 'Comercio y Control Operativo',
        category: 'Plataformas Web',
        domainLabel: 'inventory.codigosimple.dev',
        description:
          'Plataforma empresarial multi-sucursal para administrar inventarios, proveedores, lotes y control de Kardex en tiempo real, accesible desde celular o computadora con permisos diferenciados por equipo.',
        deliverables: [
          'Control de inventario y Kardex con trazabilidad en tiempo real',
          'Roles por equipo, auditoría y gestión centralizada de sucursales',
          'Experiencia fluida instalable en móviles para trabajo en campo',
        ],
        imageUrl: 'https://i.imgur.com/IMT8j12.png',
        liveUrl: 'https://inventory.codigosimple.dev/',
        quoteMessage:
          'Hola CodigoSimple.dev, vi Simple Inventory y quiero cotizar una plataforma o sistema de gestión a medida para mi empresa.',
      },
      {
        id: 'simple-english',
        title: 'Simple English',
        rubro: 'Educación Digital',
        category: 'Plataformas Web',
        domainLabel: 'english.codigosimple.dev',
        description:
          'Plataforma web interactiva para el aprendizaje de inglés mediante historias con audio organizado por niveles A1 a B1, cuentas de usuario y seguimiento continuo del avance de cada estudiante.',
        deliverables: [
          'Experiencia de estudio interactiva con audio sincronizado',
          'Rutas organizadas por nivel con seguimiento de progreso',
          'Acceso rápido con cuenta de Google y notificaciones automáticas',
        ],
        imageUrl: 'https://i.imgur.com/JqWDv5v.png',
        liveUrl: 'https://english.codigosimple.dev/',
        quoteMessage:
          'Hola CodigoSimple.dev, vi Simple English y me gustaría cotizar una plataforma educativa o aplicación web interactiva.',
      },
    ],
    demoCalloutTitle: '¿Buscas ejemplos aplicados a tu rubro?',
    demoCalloutText:
      'Podemos mostrarte demos y propuestas visuales pensadas específicamente para restaurantes, clínicas, ferreterías, servicios profesionales o comercios.',
    demoCalloutCta: 'Pedir demos por rubro en WhatsApp',
  },
  products: {
    eyebrow: 'Productos Propios',
    title: 'Tecnología propia en producción',
    subtitle:
      'Además de trabajar con clientes, diseñamos y operamos nuestras propias plataformas SaaS.',
    items: [
      {
        id: 'product-simple-inventory',
        name: 'Simple Inventory',
        tagline: 'Control de inventario y Kardex multi-tenant',
        description:
          'Plataforma SaaS multi-tenant para control de inventario y Kardex en tiempo real, con trazabilidad de movimientos, proveedores, permisos granulares por rol y operación desde celular o escritorio.',
        url: 'https://inventory.codigosimple.dev',
        urlLabel: 'inventory.codigosimple.dev',
        badge: 'SaaS Operativo',
        icon: 'boxes',
        highlights: [
          'Kardex con costo promedio ponderado en tiempo real',
          'Aislamiento multi-empresa y permisos granulares (RBAC)',
          'Aplicación web instalable (PWA) para escritorio y móvil',
        ],
      },
      {
        id: 'product-simple-english',
        name: 'Simple English',
        tagline: 'Aprendizaje de inglés con historias en audio',
        description:
          'Aplicación interactiva de aprendizaje de inglés con historias en audio niveles A1 a B1, seguimiento de progreso individual y arquitectura moderna de alto rendimiento.',
        url: 'https://english.codigosimple.dev',
        urlLabel: 'english.codigosimple.dev',
        badge: 'Plataforma EdTech',
        icon: 'book',
        highlights: [
          'Rutas estructuradas con audio sincronizado niveles A1 a B1',
          'Seguimiento de progreso e inicio de sesión con Google',
          'Infraestructura en producción con entrega rápida de audio',
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Proceso de Trabajo',
    title: 'Un proceso claro, directo y sin fricción',
    subtitle:
      'Desde la primera conversación hasta la publicación en vivo, mantienes visibilidad total del avance.',
    steps: [
      {
        number: '01',
        title: 'Diagnóstico y propuesta',
        description:
          'Nos cuentas sobre tu negocio por WhatsApp y definimos el alcance, diseño y tiempos exactos.',
      },
      {
        number: '02',
        title: 'Desarrollo ágil',
        description:
          'Construimos tu sitio o sistema priorizando velocidad de carga, diseño limpio y experiencia móvil.',
      },
      {
        number: '03',
        title: 'Revisión y lanzamiento',
        description:
          'Validas el resultado en vivo y publicamos tu proyecto listo para recibir clientes.',
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas Frecuentes',
    title: 'Resolvemos tus dudas antes de empezar',
    subtitle:
      'Información transparente sobre tiempos de entrega, modalidad de pago, alojamiento y soporte posterior.',
    items: [
      {
        id: 'tiempo-entrega',
        question: '¿En cuánto tiempo entregan una página web?',
        answer:
          'Los sitios comerciales y catálogos se entregan en pocos días una vez definidos los contenidos y el enfoque visual. Para sistemas web a medida, trabajamos bajo un cronograma acordado por etapas claras.',
      },
      {
        id: 'modalidad-pagos',
        question: '¿Cómo funcionan los pagos?',
        answer:
          'Aceptamos transferencia QR bancaria en Bolivia o pagos internacionales para clientes remotos. El proyecto se inicia con un anticipo del 50% y el saldo restante se abona al entregar el proyecto funcionando.',
      },
      {
        id: 'hosting-dominio',
        question: '¿Incluyen hosting y dominio?',
        answer:
          'Sí, ofrecemos opciones con alojamiento profesional incluido o la conexión y configuración completa sobre tu propio dominio .com o .bo con certificado SSL activo.',
      },
      {
        id: 'cambios-ampliaciones',
        question: '¿Puedo solicitar cambios o nuevas funciones después?',
        answer:
          'Sí, brindamos acompañamiento técnico continuo y cotizamos ampliaciones, nuevas secciones o integraciones adicionales conforme tu negocio crezca.',
      },
    ],
  },
  leadership: {
    eyebrow: 'Dirección del Estudio',
    name: 'Andoni Barba',
    role: 'Fundador y Director de Tecnología',
    bio: 'Ingeniero de Sistemas con experiencia construyendo sitios web comerciales, integraciones de pagos y plataformas en operación. Trato directo desde el diagnóstico hasta la publicación, sin intermediarios.',
    photoUrl: 'https://github.com/Andonny1up.png',
    profileUrl: 'https://andoni.codigosimple.dev',
    profileLabel: 'Ver trayectoria',
    linkedinUrl: 'https://www.linkedin.com/in/andoni-barba-noe/',
  },
  finalCta: {
    eyebrow: 'Hablemos de tu proyecto',
    title: '¿Listo para profesionalizar tu presencia digital?',
    subtitle:
      'Cuéntanos qué necesita tu negocio y recibe una propuesta personalizada sin compromiso directamente por WhatsApp.',
    buttonLabel: 'Cotizar por WhatsApp',
  },
}
