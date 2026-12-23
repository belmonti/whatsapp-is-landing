export interface FaqItem {
  id?: string;
  question: string;
  answer: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  shortDesc: string;
  badge?: string;
  badgeTone?: 'emerald' | 'amber' | 'teal' | 'blue';
  variant?: 'hero-dark' | 'accent-teal' | 'light' | 'wide-light';
  icon:
    | 'qr'
    | 'layers'
    | 'building'
    | 'message'
    | 'workflow'
    | 'sparkles'
    | 'layout'
    | 'list'
    | 'users'
    | 'palette'
    | 'activity'
    | 'wrench';
}

export interface StepItem {
  step: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

export interface ProductScreenItem {
  id: string;
  label: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  routeLabel: string;
}

export interface CompetitorBarItem {
  name: string;
  domain: string;
  initials: string;
  monthlyUsd: number;
  yearlyUsd: number;
  billingLabel: string;
  isOurs?: boolean;
  note?: string;
}

export const SITE_CONFIG = {
  brand: {
    productName: 'WhatsApp IS',
    companyName: 'Idea Sintética',
    domain: 'https://ideasintetica.pro',
    canonicalUrl: 'https://ideasintetica.pro/whatsapp-is/',
    seoTitle: 'WhatsApp para GoHighLevel por QR | WhatsApp IS',
    tagline: 'Tu WhatsApp. Tu infraestructura. Dentro de GoHighLevel.',
    description:
      'Conecta WhatsApp a GoHighLevel mediante QR. Automatiza conversaciones con tu propia infraestructura, personaliza tu marca y obtén una licencia vitalicia.',
    ogImage: '/whatsapp-is/images/dashboard-real.webp',
  },

  pricing: {
    currency: 'USD',
    founderPriceUsd: 47,
    nextPriceUsd: 127,
    savingsUsd: 80,
    savingsPercent: 63,
    priceIncreaseDateIso: '2027-01-31T23:59:59-03:00',
    priceIncreaseLabel: '31 de enero de 2027',
    founderLabel: 'Precio de lanzamiento',
    billingType: 'Pago único',
    capacityLimits: {
      defaultSubaccounts: 5,
      defaultWhatsappSlots: 5,
    },
  },

  checkout: {
    enabled: true,
    provider: 'custom_url' as 'pending' | 'stripe' | 'lemonsqueezy' | 'hotmart' | 'custom_url',
    checkoutUrl: 'https://whop.com/checkout/plan_2ooqN6uoJqxZN',
    previewNoticeTitle: 'Compra directa en revisión final',
    previewNoticeBody:
      'La licencia vitalicia de WhatsApp IS ($47 USD durante lanzamiento hasta el 31 de enero de 2027; luego $127 USD) se activará al conectar la pasarela oficial.',
  },

  /**
   * Video de demostración temporalmente oculto hasta incorporar el definitivo.
   */
  demoVideo: {
    enabled: false,
    isProvisionalPreview: false,
    provider: 'youtube' as 'mp4' | 'youtube' | 'vimeo' | 'loom',
    url: '',
    poster: '/images/video-stage-bg.webp',
    eyebrow: 'Demostración del sistema',
    title: 'Del instalador a tu primer QR en minutos.',
    placeholderBadge: 'Video de demostración próximamente',
    placeholderHint: 'Espacio preparado para el video oficial del producto.',
    durationLabel: 'Demo inicial',
  },

  navigation: [
    { label: 'Producto', href: '#producto-real' },
    { label: 'IA', href: '#la-ia-lo-hace-posible' },
    { label: 'Comparativa', href: '#diferencial' },
    { label: 'Infraestructura', href: '#infraestructura' },
    { label: 'Oferta $47', href: '#oferta' },
    { label: 'FAQ', href: '#faq' },
  ],

  hero: {
    ghlBadge: 'Integración directa con GoHighLevel',
    headlineLine1: 'Tu WhatsApp.',
    headlineAccent: 'Tu infraestructura.',
    headlineLine2: 'Dentro de GoHighLevel.',
    subtitle:
      'Conecta tus números de WhatsApp mediante QR, automatiza conversaciones y administra tus conexiones desde GoHighLevel. Tu WhatsApp. Tu marca. Tus reglas.',
    primaryCta: 'Obtener acceso vitalicio — $47 USD',
    secondaryCta: 'Ver el producto',
    trustPills: [
      'Pago único $47 USD (luego $127)',
      'Ahorras $80 USD (63%)',
      'Licencia vitalicia',
    ],
  },

  productScreens: [
    {
      id: 'dashboard',
      label: 'Dashboard General',
      title: 'Control central de tus líneas y subcuentas',
      caption: 'Supervisa conexiones, volumen de mensajes y accesos rápidos sin salir de GoHighLevel.',
      image: '/images/dashboard-real.webp',
      alt: 'Captura real del Dashboard General de WhatsApp IS con datos sensibles ocultos',
      routeLabel: 'WhatsApp IS · Dashboard General',
    },
    {
      id: 'constructor',
      label: 'Constructor de mensajes',
      title: 'Diseña mensajes interactivos listos para Workflows',
      caption: 'Crea encuestas (#poll verificadas) y formatos 1:1 experimentales con vista previa en línea.',
      image: '/images/screen-constructor.webp',
      alt: 'Captura real del Constructor de mensajes de WhatsApp IS',
      routeLabel: 'WhatsApp IS · Constructor de mensajes',
    },
    {
      id: 'grupos',
      label: 'Grupos WhatsApp',
      title: 'Publica en grupos desde Send SMS nativo',
      caption: 'Sincroniza grupos, autoriza dónde publicar y automatiza anuncios sin saturar tus chats 1:1.',
      image: '/images/screen-grupos.webp',
      alt: 'Captura real de la gestión de Grupos de WhatsApp IS con nombres privados ocultos',
      routeLabel: 'WhatsApp IS · Grupos WhatsApp',
    },
    {
      id: 'notificaciones',
      label: 'Alertas',
      title: 'Centro de Notificaciones cada 5 minutos',
      caption: 'Monitoreo externo desde Cloudflare con alertas nativas en GoHighLevel, correo o push.',
      image: '/images/screen-notificaciones.webp',
      alt: 'Captura real del Centro de Notificaciones de Alertas de WhatsApp IS',
      routeLabel: 'WhatsApp IS · Notificaciones de Alertas',
    },
    {
      id: 'usuarios',
      label: 'Usuarios y accesos',
      title: 'Permisos separados para agencia y clientes',
      caption: 'Roles MASTER, DUEÑO y EMPLEADO por subcuenta con credenciales individuales.',
      image: '/images/screen-usuarios.webp',
      alt: 'Captura real de Usuarios y Accesos de WhatsApp IS con datos personales ocultos',
      routeLabel: 'WhatsApp IS · Usuarios y Accesos',
    },
  ] satisfies ProductScreenItem[],

  aiPossible: {
    eyebrow: 'Despliegue asistido por IA',
    title: 'La IA lo hace posible.',
    subtitle:
      'La inteligencia artificial hace posible que tengas tu propio sistema. Hoy, nuestro instalador inteligente y tu asistente de IA te guían durante todo el proceso sin necesidad de programar.',
    assistants: [
      {
        id: 'codex',
        name: 'ChatGPT Codex',
        role: 'Asistente compatible',
        desc: 'Ejecuta el instalador inteligente y valida cada etapa guiada.',
      },
      {
        id: 'claude',
        name: 'Claude Code',
        role: 'Asistente compatible',
        desc: 'Orquesta variables, despliegues y verificaciones paso a paso.',
      },
      {
        id: 'antigravity',
        name: 'Google Antigravity',
        role: 'Asistente compatible',
        desc: 'Acompaña el despliegue en tus cuentas propias y pruebas en GHL.',
      },
    ],
    flow: [
      { step: '01', label: 'Descargas el instalador', detail: 'Paquete oficial guiado' },
      { step: '02', label: 'Tu IA configura la infra', detail: 'Cloudflare + Railway + GHL' },
      { step: '03', label: 'WhatsApp activo en GHL', detail: 'Independencia y control' },
    ],
  },

  steps: [
    {
      step: '01',
      title: 'Descarga el instalador',
      caption: 'Paquete oficial listo para ejecutar en tu equipo.',
      image: '/images/step-1-download.webp',
      alt: 'Paquete del instalador oficial de WhatsApp IS',
    },
    {
      step: '02',
      title: 'Instala con ayuda de tu IA',
      caption: 'Compatible con Antigravity, Codex y Claude Code.',
      image: '/images/step-2-ai-install.webp',
      alt: 'Instalación guiada por inteligencia artificial',
    },
    {
      step: '03',
      title: 'Conecta tu GoHighLevel',
      caption: 'Autoriza tus cuentas de Cloudflare, Railway y GHL.',
      image: '/images/step-3-connect-ghl.webp',
      alt: 'Conexión segura entre infraestructura propia y GoHighLevel',
    },
    {
      step: '04',
      title: 'Escanea el QR y opera',
      caption: 'Vincula tus líneas y gestiona todo desde tu panel.',
      image: '/images/step-4-scan-qr.webp',
      alt: 'Escaneo de código QR de WhatsApp desde el panel',
    },
  ] satisfies StepItem[],

  features: [
    {
      id: 'qr',
      title: 'Conexión mediante QR',
      shortDesc: 'Vincula tus números en segundos y comparte accesos privados protegidos con PIN para tus clientes.',
      badge: 'Disponible',
      badgeTone: 'emerald',
      variant: 'hero-dark',
      icon: 'qr',
    },
    {
      id: 'multi-line',
      title: 'Múltiples líneas de WhatsApp',
      shortDesc: '5 números base incluidos, ampliables según la capacidad de tu infraestructura.',
      badge: '5 base',
      badgeTone: 'emerald',
      variant: 'light',
      icon: 'layers',
    },
    {
      id: 'subaccounts',
      title: 'Administración de subcuentas',
      shortDesc: 'Aislamiento por cliente con enrutamiento inteligente entre líneas.',
      variant: 'light',
      icon: 'building',
    },
    {
      id: 'ghl-sync',
      title: 'Envío y recepción en GHL',
      shortDesc: 'Conversaciones bidireccionales, audios, imágenes, documentos y video.',
      variant: 'light',
      icon: 'message',
    },
    {
      id: 'workflows',
      title: 'Automatizaciones con Workflows',
      shortDesc: 'Dispara mensajes y seguimientos desde el canal nativo de GoHighLevel.',
      variant: 'light',
      icon: 'workflow',
    },
    {
      id: 'conversation-ai',
      title: 'Conversation AI',
      shortDesc: 'Automatiza tus conversaciones de WhatsApp con los agentes de inteligencia artificial de GoHighLevel mediante nuestro proveedor del canal SMS de GHL.',
      badge: 'Disponible',
      badgeTone: 'emerald',
      variant: 'light',
      icon: 'sparkles',
    },
    {
      id: 'builder',
      title: 'Constructor de mensajes',
      shortDesc: 'Encuestas (#poll) verificadas. Botones, listas y carruseles 1:1 experimentales.',
      badge: '#poll · exp.',
      badgeTone: 'teal',
      variant: 'light',
      icon: 'list',
    },
    {
      id: 'dashboard',
      title: 'Dashboard integrado en GHL',
      shortDesc: 'Supervisa líneas, mensajes, estados y alertas sin salir de GoHighLevel.',
      badge: 'Nativo',
      badgeTone: 'teal',
      variant: 'accent-teal',
      icon: 'layout',
    },
    {
      id: 'users',
      title: 'Gestión de usuarios y accesos',
      shortDesc: 'Roles MASTER, DUEÑO y EMPLEADO con permisos separados por subcuenta.',
      variant: 'light',
      icon: 'users',
    },
    {
      id: 'whitelabel',
      title: 'Personalización White Label',
      shortDesc: 'Tu marca, dominio, colores y modo claro/oscuro desde tu propio panel.',
      variant: 'light',
      icon: 'palette',
    },
    {
      id: 'infra-monitor',
      title: 'Monitoreo de infraestructura',
      shortDesc: 'Visualiza tu consumo en Railway y recibe alertas de estado cada 5 minutos.',
      variant: 'wide-light',
      icon: 'activity',
    },
    {
      id: 'installer',
      title: 'Instalador IA y autorreparación',
      shortDesc: 'Smart Installer activo. Módulo de autorreparación local en estabilización (RC).',
      badge: 'RC local',
      badgeTone: 'amber',
      variant: 'wide-light',
      icon: 'wrench',
    },
  ] satisfies FeatureItem[],

  comparison: {
    eyebrow: 'Comparativa real de 12 meses',
    title: 'Una alternativa de pago único a GoGHL, WaGHL y Wazzap.',
    subtitle: 'Deja de pagar por utilizar una solución que puedes tener como propia. WhatsApp GHL sin mensualidad de software.',
    verifiedDate: '23 de diciembre de 2026',
    sources: [
      { label: 'Wazzap', url: 'https://www.wazzap.mx/precios' },
      { label: 'WaGHL', url: 'https://waghl.com/' },
      { label: 'GoGHL', url: 'https://goghl.ai/es/' },
    ],
    items: [
      {
        name: 'WaGHL',
        domain: 'waghl.com',
        initials: 'WG',
        monthlyUsd: 29,
        yearlyUsd: 348,
        billingLabel: '$29 USD/mes',
        note: 'Plan estándar · 1 subcuenta',
      },
      {
        name: 'GoGHL',
        domain: 'goghl.ai',
        initials: 'GG',
        monthlyUsd: 29,
        yearlyUsd: 348,
        billingLabel: '$29 USD/mes',
        note: '1 a 2 subcuentas · base mensual',
      },
      {
        name: 'Wazzap',
        domain: 'wazzap.mx',
        initials: 'WZ',
        monthlyUsd: 19,
        yearlyUsd: 228,
        billingLabel: '$19 USD/mes',
        note: 'Primera subcuenta · base mensual',
      },
      {
        name: 'WhatsApp IS',
        domain: 'ideasintetica.pro',
        initials: 'IS',
        monthlyUsd: 0,
        yearlyUsd: 47,
        billingLabel: '$47 USD único',
        isOurs: true,
        note: 'Licencia vitalicia · pago único',
      },
    ] satisfies CompetitorBarItem[],
    disclaimer:
      'Comparación de facturación mensual estándar para 1 subcuenta (sin descuentos anuales ni promociones temporales), verificada en wazzap.mx, waghl.com y goghl.ai. No representa equivalencia absoluta de prestaciones. En WhatsApp IS, los costos externos de infraestructura dependen del consumo real.',
    ctaLabel: 'Obtener acceso vitalicio — $47 USD',
  },

  security: {
    eyebrow: 'Seguridad y privacidad',
    title: 'Tus sesiones y datos viven exclusivamente en tu infraestructura.',
    subtitle:
      'Las sesiones vinculadas mediante WhatsApp mantienen el cifrado de extremo a extremo propio del protocolo de WhatsApp entre dispositivos. Al desplegar el puente en tus propias cuentas, Idea Sintética no almacena ni lee tus conversaciones.',
    pillars: [
      { title: 'Infraestructura propia', desc: 'Desplegado en tu Cloudflare y Railway sin servidores compartidos.' },
      { title: 'Control de tus datos', desc: 'Credenciales, sesiones e historial residen bajo tu propia cuenta.' },
      { title: 'Conexiones seguras', desc: 'Comunicación HTTPS/TLS y autorización OAuth directa con GoHighLevel.' },
      { title: 'Validación criptográfica', desc: 'Protección de accesos y PIN mediante hashing PBKDF2 en tu entorno.' },
      { title: 'Gestión independiente', desc: 'Administras, reconectas o desconectas cada número cuando lo necesites.' },
    ],
    scopeNote:
      'Alcance técnico: el cifrado de extremo a extremo aplica al transporte del protocolo de WhatsApp entre dispositivos vinculados. Los mensajes procesados por GoHighLevel se rigen por la seguridad de tu cuenta de GHL. No garantiza inmunidad frente a políticas o bloqueos de WhatsApp.',
  },

  infrastructure: {
    eyebrow: 'Tu infraestructura, tu control',
    title: 'Corre en tus cuentas. Escala a tu ritmo.',
    subtitle:
      'Cada comprador administra sus conexiones y consumo directamente con sus proveedores.',
    nodes: [
      { label: 'GoHighLevel', detail: 'CRM y Workflows', highlight: false },
      { label: 'Cloudflare', detail: 'Plan gratuito amplio', highlight: false },
      { label: 'Railway', detail: 'GRATIS o desde $5 USD/mes', subdetail: 'Según tu consumo.', highlight: true },
      { label: 'WhatsApp', detail: 'Líneas vinculadas por QR', highlight: false },
    ],
    costNotice:
      'Los costos operativos de infraestructura se pagan directamente a cada proveedor según tu consumo real. La licencia de WhatsApp IS no incluye mensualidades propias.',
  },

  founderOffer: {
    eyebrow: 'Oferta de lanzamiento · Hasta el 31 de enero de 2027',
    title: 'El mejor momento para tener tu propio WhatsApp es ahora.',
    subtitle: 'Hoy puedes conseguir tu licencia por $80 USD menos. Quienes compren durante el lanzamiento conservarán su licencia vitalicia bajo las condiciones adquiridas.',
    priceUsd: 47,
    nextPriceUsd: 127,
    savingsUsd: 80,
    savingsPercent: 63,
    ctaLabel: 'Obtener acceso vitalicio — $47 USD',
    priceNote: 'Infraestructura externa (Cloudflare / Railway) según consumo real.',
    communityHighlight:
      'Forma parte de nuestra comunidad fundadora: acceso privado para recibir actualizaciones, resolver dudas y sugerir mejoras en la evolución del producto.',
    included: [
      'Licencia vitalicia de WhatsApp IS y actualizaciones.',
      'Instalador inteligente asistido por IA.',
      'Cinco subcuentas y cinco números base, ampliables según la capacidad del sistema.',
      'Panel integrado directamente en GoHighLevel.',
      'Personalización White Label y dominio personalizado.',
      'Constructor de mensajes.',
      'Automatizaciones, Conversation AI y envío a grupos.',
      'Video tutorial de instalación completa.',
      'Acceso a comunidad privada de WhatsApp o Telegram para actualizaciones, sugerencias y resolución de dudas.',
    ],
  },

  faqs: [
    {
      question: '¿Necesito pagar una mensualidad?',
      answer:
        'WhatsApp IS no tiene mensualidades propias. Puedes comenzar utilizando Railway en su plan gratuito y conectar desde uno hasta tres números de WhatsApp, siempre que tu consumo se mantenga dentro de los recursos gratuitos disponibles. Esta capacidad es una estimación de nuestra solución y depende del consumo real, no un límite oficial establecido por Railway.\n\nSi solo necesitas conectar un número y tienes un volumen moderado de mensajes, puedes comenzar sin contratar un plan de pago. Si necesitas mayor capacidad, puedes ampliar tu infraestructura con Railway Hobby, desde $5 USD al mes según consumo, lo que te permite gestionar más números sin contratar una aplicación adicional de $19, $30 o $49 USD mensuales. Cualquier importe adicional se paga directamente a Railway.',
    },
    {
      question: '¿Qué pasa el 31 de enero de 2027 con el precio?',
      answer:
        'El precio de lanzamiento de $47 USD subirá a $127 USD el 31 de enero de 2027 (hora de Chile). Quienes compren antes de esa fecha conservarán su licencia vitalicia y las condiciones adquiridas.',
    },
    {
      question: '¿Puedo instalar WhatsApp IS si no soy dueño de una agencia de GoHighLevel?',
      answer:
        '¡Por supuesto! WhatsApp IS está diseñado tanto para dueños de agencias como para usuarios de subcuentas.\n\nSi solo tienes acceso a una subcuenta, puedes realizar la instalación de forma independiente. Lo único que necesitarás es solicitar a tu proveedor de GoHighLevel que configure WhatsApp IS como tu proveedor del canal SMS, si no tienes permisos para hacerlo.\n\n¡El resto lo puedes hacer tú mismo con ayuda de la IA y nuestro instalador inteligente!',
    },
    {
      question: '¿Necesito saber programar para instalarlo?',
      answer:
        'No. Recibirás un instalador inteligente que realiza de forma casi autónoma las tareas técnicas con ayuda de Antigravity, Codex o Claude Code. Solo debes seguir las instrucciones del asistente, iniciar sesión en tus cuentas y realizar las autorizaciones que te solicite durante el proceso. Además, recibirás un video explicativo de la instalación completa para que puedas seguir el procedimiento paso a paso.',
    },
    {
      question: '¿Es la API oficial de WhatsApp Business?',
      answer:
        'No. Utiliza conexión mediante código QR (dispositivos vinculados), evitando pagos por conversación de Meta, pero sujeto a las políticas y condiciones de uso de WhatsApp.',
    },
    {
      question: '¿Idea Sintética tiene acceso a mis chats o clientes?',
      answer:
        'No. Todas tus sesiones, mensajes y credenciales se almacenan exclusivamente en tu propia cuenta de Cloudflare y Railway.',
    },
    {
      id: 'faq-garantia',
      question: '¿Tengo garantía si el sistema no cumple mis expectativas?',
      answer:
        'Sí. Tienes 30 días de garantía desde tu compra para instalar, utilizar y evaluar WhatsApp IS.\n\nSi después de probarlo decides que no es lo que necesitas, puedes solicitar la devolución de tu dinero. Solo te pediremos una captura que demuestre que instalaste y probaste el sistema, junto con una breve explicación de tu experiencia.\n\nSi tienes dificultades durante la instalación, podrás solicitar ayuda a través de nuestra comunidad. Si un fallo atribuible al producto impide completar la instalación, también podrás solicitar la devolución.',
    },
  ] satisfies FaqItem[],

  legal: {
    qrDisclaimer:
      'Aviso: WhatsApp IS utiliza conexión QR (dispositivos vinculados) y no corresponde a la API oficial de WhatsApp Business; su uso está sujeto a las condiciones y políticas de WhatsApp.',
    trademarkNote:
      'Idea Sintética es independiente y no está afiliada ni certificada oficialmente por Meta Platforms, Inc., GoHighLevel, Cloudflare ni Railway.',
    copyright: `© ${new Date().getFullYear()} Idea Sintética — WhatsApp IS.`,
  },
} as const;
