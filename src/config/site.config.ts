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

export const SITE_CONFIG = {
  brand: {
    productName: 'WhatsApp IS',
    companyName: 'Idea Sintética',
    domain: 'https://ideasintetica.pro',
    canonicalUrl: 'https://ideasintetica.pro/whatsapp',
    tagline: 'Tu WhatsApp. Tu infraestructura. Dentro de GoHighLevel.',
    description:
      'Conecta tus números de WhatsApp mediante QR, automatiza conversaciones y administra tus conexiones desde GoHighLevel sobre tu propio Cloudflare y Railway. Licencia fundador $47 USD pago único.',
    ogImage: '/images/byoc-architecture.webp',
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
   * Espacio preparado para el video real de demostración.
   * Cambia `enabled: true` y define `provider` + `url` cuando tengas el video listo.
   * Soporta: 'mp4' (archivo local o URL directa), 'youtube', 'vimeo' o 'loom'.
   */
  demoVideo: {
    enabled: false,
    provider: 'mp4' as 'mp4' | 'youtube' | 'vimeo' | 'loom',
    url: '',
    poster: '/images/video-stage-bg.webp',
    eyebrow: 'Demostración del sistema',
    title: 'Del instalador a tu primer QR en minutos.',
    placeholderBadge: 'Video de demostración próximamente',
    placeholderHint: 'Espacio listo para insertar el video oficial sin modificar el diseño.',
    durationLabel: 'Demo inicial',
  },

  navigation: [
    { label: 'Demo', href: '#demo-video' },
    { label: 'Cómo funciona', href: '#como-funciona' },
    { label: 'Características', href: '#caracteristicas' },
    { label: 'Infraestructura', href: '#infraestructura' },
    { label: 'Precio', href: '#oferta' },
    { label: 'FAQ', href: '#faq' },
  ],

  hero: {
    eyebrow: 'BYOC · GoHighLevel + WhatsApp QR',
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
      shortDesc: 'Roles de Dueño y Empleado con permisos separados por subcuenta.',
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
        'No. Abres el instalador con tu IA (Antigravity, Codex o Claude Code) y sigues el asistente guiado. Solo inicias sesión y autorizas tus cuentas propias.',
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
      'Idea Sintética es independiente de Meta Platforms, Inc., GoHighLevel, Cloudflare y Railway.',
    copyright: `© ${new Date().getFullYear()} Idea Sintética — WhatsApp IS.`,
  },
} as const;
