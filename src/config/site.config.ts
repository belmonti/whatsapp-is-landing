export interface FaqItem {
  question: string;
  answer: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  shortDesc: string;
  badge?: string;
  badgeTone?: 'emerald' | 'amber' | 'teal' | 'slate';
  span?: 'wide' | 'normal';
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

export const SITE_CONFIG = {
  brand: {
    productName: 'WhatsApp IS',
    companyName: 'Idea Sintética',
    domain: 'https://ideasintetica.pro',
    canonicalUrl: 'https://ideasintetica.pro/whatsapp',
    tagline: 'Tu WhatsApp. Tu infraestructura. Dentro de GoHighLevel.',
    description:
      'Conecta tus números de WhatsApp mediante QR, automatiza conversaciones y administra tus conexiones desde GoHighLevel sobre tu propio Cloudflare y Railway. Licencia fundador $47 USD pago único.',
    ogImage: '/images/dashboard-real.webp',
  },

  pricing: {
    currency: 'USD',
    founderPriceUsd: 47,
    founderLabel: 'Acceso Fundador',
    billingType: 'Pago único',
    capacityLimits: {
      defaultSubaccounts: 5,
      defaultWhatsappSlots: 5,
      expandableUpTo: 20,
    },
  },

  /**
   * Pasarela de pago preparada para futura activación.
   * Mantener `enabled: false` durante la revisión comercial previa al lanzamiento.
   */
  checkout: {
    enabled: false,
    provider: 'pending' as 'pending' | 'stripe' | 'lemonsqueezy' | 'hotmart' | 'custom_url',
    checkoutUrl: '',
    previewNoticeTitle: 'Compra directa en revisión final',
    previewNoticeBody:
      'El acceso Fundador ($47 USD pago único) se activará tras aprobar esta vista previa y conectar la pasarela oficial.',
  },

  /**
   * Video de demostración.
   * IMPORTANTE: Actualmente apunta a un video PROVISIONAL solo para validar el diseño del reproductor.
   * Reemplaza `url` y pon `isProvisionalPreview: false` antes de la publicación oficial.
   */
  demoVideo: {
    enabled: true,
    isProvisionalPreview: true,
    provider: 'youtube' as 'mp4' | 'youtube' | 'vimeo' | 'loom',
    url: 'https://www.youtube.com/watch?v=K0QV6X4Vem8',
    poster: '/images/video-stage-bg.webp',
    eyebrow: 'Demostración del sistema',
    title: 'Del instalador a tu primer QR en minutos.',
    placeholderBadge: 'Video provisional de vista previa',
    placeholderHint:
      'Este enlace se usa solo para probar el reproductor. No corresponde a la demostración definitiva de WhatsApp IS.',
    durationLabel: 'Vista previa temporal',
  },

  navigation: [
    { label: 'Demo', href: '#demo-video' },
    { label: 'Producto', href: '#producto-real' },
    { label: 'IA', href: '#la-ia-lo-hace-posible' },
    { label: 'Seguridad', href: '#seguridad' },
    { label: 'Precio', href: '#oferta' },
    { label: 'FAQ', href: '#faq' },
  ],

  hero: {
    ghlBadge: 'Integración directa con GoHighLevel',
    headlineLine1: 'Tu WhatsApp.',
    headlineAccent: 'Tu infraestructura.',
    headlineLine2: 'Dentro de GoHighLevel.',
    subtitle:
      'Conecta tus números de WhatsApp mediante QR, automatiza conversaciones y administra tus conexiones desde GoHighLevel.',
    primaryCta: 'Obtener acceso fundador — $47 USD',
    secondaryCta: 'Ver demostración',
    trustPills: [
      'Pago único $47 USD',
      'Sin mensualidades de licencia',
      'Infraestructura 100% tuya',
    ],
  },

  productScreens: [
    {
      id: 'dashboard',
      label: 'Dashboard General',
      title: 'Control central de tus líneas y subcuentas',
      caption: 'Supervisa el estado de conexión, volumen de mensajes y accesos rápidos sin salir de GoHighLevel.',
      image: '/images/dashboard-real.webp',
      alt: 'Captura real del Dashboard General de WhatsApp IS con datos sensibles ocultos',
      routeLabel: 'WhatsApp IS · Dashboard General',
    },
    {
      id: 'constructor',
      label: 'Constructor de mensajes',
      title: 'Diseña mensajes interactivos listos para Workflows',
      caption: 'Crea encuestas (#poll verificadas) y formatos 1:1 experimentales con vista previa y código listo para Send SMS.',
      image: '/images/screen-constructor.webp',
      alt: 'Captura real del Constructor de mensajes de WhatsApp IS',
      routeLabel: 'WhatsApp IS · Constructor de mensajes',
    },
    {
      id: 'grupos',
      label: 'Grupos WhatsApp',
      title: 'Publica en grupos desde Send SMS nativo',
      caption: 'Sincroniza grupos, autoriza dónde publicar y vincula etiquetas sin saturar tu bandeja de chats 1:1.',
      image: '/images/screen-grupos.webp',
      alt: 'Captura real de la gestión de Grupos de WhatsApp IS con nombres privados ocultos',
      routeLabel: 'WhatsApp IS · Grupos WhatsApp',
    },
    {
      id: 'notificaciones',
      label: 'Alertas',
      title: 'Centro de Notificaciones cada 5 minutos',
      caption: 'Monitoreo externo desde Cloudflare con alertas nativas en GoHighLevel, correo o push ante desconexiones.',
      image: '/images/screen-notificaciones.webp',
      alt: 'Captura real del Centro de Notificaciones de Alertas de WhatsApp IS',
      routeLabel: 'WhatsApp IS · Notificaciones de Alertas',
    },
    {
      id: 'usuarios',
      label: 'Usuarios y accesos',
      title: 'Permisos separados para agencia y clientes',
      caption: 'Asigna roles MASTER, DUEÑO o EMPLEADO por subcuenta con credenciales individuales y control de sesiones.',
      image: '/images/screen-usuarios.webp',
      alt: 'Captura real de Usuarios y Accesos de WhatsApp IS con datos personales ocultos',
      routeLabel: 'WhatsApp IS · Usuarios y Accesos',
    },
  ] satisfies ProductScreenItem[],

  aiPossible: {
    eyebrow: 'Despliegue asistido por IA',
    title: 'La IA lo hace posible.',
    subtitle:
      'Antes necesitabas conocimientos avanzados de programación para construir tu propio sistema. Hoy, nuestro instalador inteligente y tu asistente de IA te guían durante todo el proceso.',
    assistants: [
      {
        id: 'codex',
        name: 'ChatGPT Codex',
        role: 'Asistente de instalación',
        desc: 'Ejecuta el instalador inteligente y valida cada etapa guiada.',
      },
      {
        id: 'claude',
        name: 'Claude Code',
        role: 'Asistente de instalación',
        desc: 'Orquesta variables, despliegues y verificaciones sin código manual.',
      },
      {
        id: 'antigravity',
        name: 'Google Antigravity',
        role: 'Asistente de instalación',
        desc: 'Acompaña el despliegue en tus cuentas propias y pruebas en GHL.',
      },
    ],
    flow: [
      { step: '01', label: 'Descargas el instalador', detail: 'Paquete oficial local' },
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
      shortDesc: 'Vincula líneas y entrega enlaces privados /connect/:token con PIN.',
      badge: 'Disponible',
      badgeTone: 'emerald',
      span: 'wide',
      icon: 'qr',
    },
    {
      id: 'multi-line',
      title: 'Múltiples líneas de WhatsApp',
      shortDesc: '5 números base incluidos, ampliables hasta 20 según tus recursos.',
      badge: '5–20 líneas',
      badgeTone: 'emerald',
      icon: 'layers',
    },
    {
      id: 'subaccounts',
      title: 'Administración de subcuentas',
      shortDesc: 'Aislamiento por cliente con enrutamiento #WA1..#WAN.',
      icon: 'building',
    },
    {
      id: 'ghl-sync',
      title: 'Envío y recepción en GHL',
      shortDesc: 'Chats bidireccionales, audios, imágenes, docs y video en tiempo real.',
      icon: 'message',
    },
    {
      id: 'workflows',
      title: 'Automatizaciones con Workflows',
      shortDesc: 'Dispara mensajes y seguimientos desde el canal nativo de GoHighLevel.',
      icon: 'workflow',
    },
    {
      id: 'conversation-ai',
      title: 'Compatibilidad Conversation AI',
      shortDesc: 'Opera vía canal SMS de GHL. Validado en piloto; validación ampliada en curso.',
      badge: 'Piloto',
      badgeTone: 'amber',
      icon: 'sparkles',
    },
    {
      id: 'builder',
      title: 'Constructor de mensajes',
      shortDesc: 'Encuestas (#poll) verificadas. Botones, listas y carruseles 1:1 experimentales.',
      badge: '#poll · exp.',
      badgeTone: 'teal',
      icon: 'list',
    },
    {
      id: 'dashboard',
      title: 'Dashboard integrado en GHL',
      shortDesc: 'Supervisa líneas, mensajes, estados y alertas sin salir de GoHighLevel.',
      badge: 'Nativo',
      badgeTone: 'emerald',
      span: 'wide',
      icon: 'layout',
    },
    {
      id: 'users',
      title: 'Gestión de usuarios y accesos',
      shortDesc: 'Roles MASTER, DUEÑO y EMPLEADO con permisos separados por subcuenta.',
      icon: 'users',
    },
    {
      id: 'whitelabel',
      title: 'Personalización White Label',
      shortDesc: 'Tu logo, paleta y modo claro/oscuro en el panel y portales cliente.',
      icon: 'palette',
    },
    {
      id: 'infra-monitor',
      title: 'Monitoreo de infraestructura',
      shortDesc: 'Visualiza consumo de Railway y alertas de desconexión cada 5 min.',
      span: 'wide',
      icon: 'activity',
    },
    {
      id: 'installer',
      title: 'Instalador IA y autorreparación',
      shortDesc: 'Smart Installer activo. Self-Healing local en estabilización (RC).',
      badge: 'RC local',
      badgeTone: 'amber',
      span: 'wide',
      icon: 'wrench',
    },
  ] satisfies FeatureItem[],

  security: {
    eyebrow: 'Seguridad y privacidad',
    title: 'Tus sesiones y datos viven exclusivamente en tu infraestructura.',
    subtitle:
      'Las sesiones vinculadas mediante WhatsApp mantienen el cifrado de extremo a extremo propio del protocolo de WhatsApp entre dispositivos. Al enrutar el puente en tus propias cuentas de Cloudflare y Railway, Idea Sintética no almacena ni lee tus conversaciones.',
    pillars: [
      {
        title: 'Infraestructura propia',
        desc: 'Desplegado en tu Cloudflare y tu Railway sin servidores compartidos.',
      },
      {
        title: 'Control de tus datos',
        desc: 'Credenciales, sesiones e historial residen bajo tu propia cuenta.',
      },
      {
        title: 'Conexiones seguras',
        desc: 'Comunicación mediante HTTPS/TLS y autorización OAuth directa con GoHighLevel.',
      },
      {
        title: 'Validación criptográfica',
        desc: 'Protección de accesos y PIN mediante hashing PBKDF2 en tu entorno.',
      },
      {
        title: 'Gestión independiente',
        desc: 'Administras, reconectas o desconectas cada número cuando lo necesites.',
      },
    ],
    scopeNote:
      'Alcance técnico: el cifrado de extremo a extremo aplica al transporte del protocolo de WhatsApp entre dispositivos vinculados. Los mensajes procesados por GoHighLevel se rigen por la seguridad de tu cuenta de GHL. No garantiza inmunidad frente a políticas o bloqueos de WhatsApp.',
  },

  infrastructure: {
    eyebrow: 'Tu infraestructura, tu control',
    title: 'Corre en tus cuentas. Nunca en servidores compartidos.',
    subtitle:
      'Cada comprador administra sus conexiones, sus datos y su consumo directo en Cloudflare y Railway.',
    nodes: [
      { label: 'GoHighLevel', detail: 'CRM y Workflows', accent: 'slate' as const },
      { label: 'Cloudflare', detail: 'Workers + D1 (Plan Free amplio)', accent: 'teal' as const },
      { label: 'Railway', detail: 'Motor 24/7 (Hobby ~$5/mes)', accent: 'emerald' as const },
      { label: 'WhatsApp', detail: 'Líneas vinculadas por QR', accent: 'emerald' as const },
    ],
    costNotice:
      'Costos externos no incluidos: Cloudflare ofrece plan gratuito amplio; Railway ofrece Trial/Free para pruebas (con pausa por inactividad) y plan Hobby desde ~$5 USD/mes para operación continua 24/7 según consumo.',
  },

  founderOffer: {
    eyebrow: 'Oferta comercial',
    title: 'Licencia vitalicia. Pago único.',
    priceUsd: 47,
    ctaLabel: 'Comprar licencia — $47 USD',
    included: [
      'Licencia vitalicia de WhatsApp IS y actualizaciones',
      'Instalador Inteligente (Antigravity, Codex, Claude Code)',
      '5 subcuentas y 5 números base (ampliable hasta 20)',
      'Panel integrado en GHL, White Label y portales /connect/:token',
      'Grupos, constructor (#poll) y alertas de estado cada 5 min',
    ],
    note: 'El pago único cubre el software. Tu cuenta de GoHighLevel, Cloudflare y Railway corren directamente a tu nombre.',
  },

  faqs: [
    {
      question: '¿Qué incluye el pago único de $47 USD?',
      answer:
        'La licencia vitalicia de WhatsApp IS, actualizaciones futuras y el Instalador Inteligente. Sin mensualidades hacia Idea Sintética. GoHighLevel, Cloudflare y Railway se contratan directamente a tu nombre.',
    },
    {
      question: '¿La infraestructura es gratuita ilimitada?',
      answer:
        'No. Cloudflare Workers + D1 cuenta con un plan gratuito amplio, pero el plan Free de Railway pausa contenedores inactivos. Para operar 24/7 recomendamos Railway Hobby desde ~$5 USD/mes base según tu consumo.',
    },
    {
      question: '¿Necesito saber programar para instalarlo?',
      answer:
        'No. Abres el instalador con tu IA (ChatGPT Codex, Claude Code o Google Antigravity) y sigues el asistente guiado. Solo inicias sesión y autorizas tus cuentas propias.',
    },
    {
      question: '¿Es la API oficial de WhatsApp Business?',
      answer:
        'No. Utiliza conexión mediante código QR (dispositivos vinculados), evitando pagos por conversación de Meta, pero sujeto a las políticas y condiciones de uso de WhatsApp.',
    },
    {
      question: '¿Idea Sintética tiene acceso a mis chats o clientes?',
      answer:
        'Nunca. Todas tus sesiones, mensajes y credenciales se almacenan exclusivamente en tu propia cuenta de Cloudflare y Railway.',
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
