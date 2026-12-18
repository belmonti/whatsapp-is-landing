export interface CompetitorComparisonRow {
  criterion: string;
  whatsappIs: string;
  monthlyQrProviders: string;
  officialMetaApi: string;
  evolutionApiManual: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  brand: {
    productName: 'WhatsApp IS',
    companyName: 'Idea Sintética',
    domain: 'https://whatsappis.ideasintetica.pro',
    tagline: 'Tu WhatsApp. Tu infraestructura. Tus reglas.',
    description:
      'Conecta WhatsApp QR directamente con GoHighLevel sobre tu propio Cloudflare y Railway. Licencia fundador $47 USD pago único, sin mensualidades.',
  },

  pricing: {
    currency: 'USD',
    founderPriceUsd: 47,
    founderLabel: 'Acceso Fundador',
    billingType: 'Pago único',
    defaultCalculator: {
      subaccounts: 5,
      whatsappNumbers: 5,
      competitorMonthlyPerSubaccountUsd: 19,
      ownInfraMonthlyUsd: 5,
      presets: [
        { label: 'LeadConnector ($10 + Meta)', pricePerSubaccount: 10 },
        { label: 'WaGHL / Wazzap (~$19)', pricePerSubaccount: 19 },
        { label: 'GoGHL ($29)', pricePerSubaccount: 29 },
      ],
    },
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
    previewNoticeTitle: 'Checkout en revisión previa al lanzamiento',
    previewNoticeBody:
      'La compra directa de la licencia Fundador ($47 USD) se activará tras aprobar esta versión. La integración ya está lista en la configuración central.',
  },

  navigation: [
    { label: 'Ahorro', href: '#calculadora' },
    { label: 'Producto', href: '#producto' },
    { label: 'Capacidades', href: '#capacidades' },
    { label: 'Instalación IA', href: '#instalacion-ia' },
    { label: 'Comparativa', href: '#comparativa' },
    { label: 'Oferta $47', href: '#oferta-fundador' },
  ],

  hero: {
    eyebrow: 'BYOC · GOHIGHLEVEL + WHATSAPP QR',
    headlineStart: 'Tu WhatsApp.',
    headlineAccent: 'Tu infraestructura.',
    headlineEnd: 'Tus reglas.',
    subtitle:
      'Integra WhatsApp mediante QR directo en GoHighLevel, elimina las mensualidades por subcuenta y despliega todo con ayuda de la IA.',
    primaryCta: 'Obtener acceso fundador por $47 USD',
    secondaryCta: 'Calcular tu ahorro',
    trustPills: [
      'Pago único de $47 USD',
      'Sin rentas mensuales por licencia',
      'Tu propio Cloudflare y Railway',
    ],
  },

  installerSteps: [
    { step: '01', title: 'Descarga el paquete', text: 'Descomprime el instalador oficial en una carpeta.' },
    { step: '02', title: 'Abre con tu IA', text: 'Usa Antigravity, Codex o Claude Code y escribe "Instalar WhatsApp IS".' },
    { step: '03', title: 'Autoriza tus cuentas', text: 'Confirma tus credenciales en Cloudflare, Railway y GHL Marketplace.' },
    { step: '04', title: 'Escanea tu QR en GHL', text: 'Abre el panel integrado y vincula tus líneas en segundos.' },
  ],

  ecosystem: {
    cycle: [
      'Detección de errores',
      'Diagnóstico',
      'Reparación segura',
      'Verificación',
      'Aprendizaje colectivo',
      'Nuevas mejoras',
    ],
    components: [
      {
        name: 'Smart Installer',
        tag: 'Disponible',
        status: 'active' as const,
        description:
          'Despliega en 7 etapas hacia tus cuentas propias, cifra secretos en tu sistema operativo y verifica cada servicio.',
      },
      {
        name: 'Self-Healing Engine',
        tag: 'Local en estabilización (RC)',
        status: 'stabilizing' as const,
        description:
          'Diagnostica fallos conocidos con huella anonimizada y aplica recetas locales reversibles. Sin ejecución remota activa.',
      },
      {
        name: 'Intelligence Center',
        tag: 'Opt-in (desactivado por defecto)',
        status: 'optin' as const,
        description:
          'Si lo autorizas, envía solo códigos técnicos sanitizados para mejorar futuras versiones. Nunca chats ni credenciales.',
      },
    ],
  },

  comparison: [
    {
      criterion: 'Licencia de software',
      whatsappIs: '$47 USD pago único (vitalicio)',
      monthlyQrProviders: '$15 – $29 USD / mes por subcuenta',
      officialMetaApi: '$10 / mes + tarifa Meta por mensaje',
      evolutionApiManual: 'Open Source ($0), montaje manual',
    },
    {
      criterion: 'Infraestructura y datos',
      whatsappIs: '100% propia (tu Cloudflare + Railway)',
      monthlyQrProviders: 'Servidores compartidos del proveedor',
      officialMetaApi: 'Servidores Meta / LeadConnector',
      evolutionApiManual: 'VPS propio administrado manualmente',
    },
    {
      criterion: 'Costo extra por subcuenta',
      whatsappIs: '$0 de licencia (5 base, hasta 20)',
      monthlyQrProviders: 'Cobro mensual por cada subcuenta',
      officialMetaApi: '$10 USD / mes por subcuenta',
      evolutionApiManual: 'Limitado a RAM/CPU del VPS',
    },
    {
      criterion: 'White Label y portal cliente',
      whatsappIs: 'Panel GHL + /connect/:token + alertas',
      monthlyQrProviders: 'Parcial o en planes agencia altos',
      officialMetaApi: 'Estándar LeadConnector',
      evolutionApiManual: 'Solo con desarrollo propio',
    },
    {
      criterion: 'Instalación y mantenimiento',
      whatsappIs: 'Instalador guiado por IA + actualizaciones',
      monthlyQrProviders: 'Gestionado mientras pagues',
      officialMetaApi: 'Verificación empresarial y plantillas',
      evolutionApiManual: 'Docker, terminal, n8n y parches',
    },
    {
      criterion: 'Independencia tecnológica',
      whatsappIs: 'Total: operas sin Idea Sintética',
      monthlyQrProviders: 'Dependes del proveedor y sus precios',
      officialMetaApi: 'Sujeto a reglas y costos de Meta',
      evolutionApiManual: 'Alta, con alta carga técnica',
    },
  ] satisfies CompetitorComparisonRow[],

  founderOffer: {
    priceUsd: 47,
    ctaLabel: 'Obtener acceso fundador por $47 USD',
    included: [
      'Licencia vitalicia de WhatsApp IS y actualizaciones incluidas',
      'Instalador Inteligente para Antigravity, Codex y Claude Code',
      '5 subcuentas y 5 números WhatsApp base (ampliable hasta 20)',
      'Panel integrado en GoHighLevel, White Label y portales /connect/:token',
      'Grupos WhatsApp, constructor interactivo y alertas cada 5 min',
    ],
    externalCostsNote:
      'La licencia ($47 USD) cubre el software. Tu infraestructura corre en tus cuentas: Cloudflare Workers + D1 cuenta con plan gratuito amplio; Railway ofrece Trial/Free para pruebas (con pausa por inactividad) y plan Hobby desde ~$5 USD/mes para operación continua 24/7 según consumo.',
  },

  faqs: [
    {
      question: '¿Qué incluye el pago único de $47 USD y qué corre por mi cuenta?',
      answer:
        'Incluye la licencia vitalicia del software WhatsApp IS, sus actualizaciones y el Instalador Inteligente. Tu cuenta de GoHighLevel, Cloudflare y Railway se contratan directamente a tu nombre sin intermediarios.',
    },
    {
      question: '¿Railway es gratis para cualquier volumen de uso?',
      answer:
        'No. Cloudflare ofrece un plan gratuito amplio para el enrutador, pero el plan Free de Railway suspende contenedores inactivos. Para operar 24/7 recomendamos el plan Hobby desde ~$5 USD/mes base, escalando según tus sesiones y tráfico.',
    },
    {
      question: '¿Necesito saber programar para instalarlo?',
      answer:
        'No. Abres el instalador en Antigravity, Codex o Claude Code y el Centro de Instalación guía el despliegue. Solo inicias sesión y autorizas tus cuentas (Cloudflare, Railway y GHL Marketplace) por seguridad.',
    },
    {
      question: '¿La conexión QR equivale a la API oficial de WhatsApp Business?',
      answer:
        'No. Funciona mediante código QR (dispositivos vinculados), evitando pagos por conversación de Meta, pero sujeto a las condiciones de uso y políticas anti-spam de WhatsApp.',
    },
    {
      question: '¿Es compatible con Conversation AI y mensajes interactivos?',
      answer:
        'Opera sobre el canal SMS de GoHighLevel: Conversation AI está validado en piloto con validación ampliada en curso. En el Constructor, las encuestas (#poll) están verificadas y botones/listas/carruseles en 1:1 dependen de compatibilidad de WhatsApp.',
    },
    {
      question: '¿Idea Sintética tiene acceso a mis chats o los de mis clientes?',
      answer:
        'Nunca. Toda tu mensajería y credenciales viven cifradas en tu propia cuenta de Cloudflare y Railway.',
    },
  ] satisfies FaqItem[],

  legal: {
    qrDisclaimer:
      'Aviso: WhatsApp IS utiliza conexión QR (dispositivos vinculados) y no corresponde a la API oficial de WhatsApp Business; su uso está sujeto a las condiciones y restricciones de WhatsApp.',
    trademarkNote:
      'Idea Sintética es independiente de Meta Platforms, Inc., GoHighLevel, Cloudflare y Railway.',
    copyright: `© ${new Date().getFullYear()} Idea Sintética — WhatsApp IS.`,
  },
} as const;
