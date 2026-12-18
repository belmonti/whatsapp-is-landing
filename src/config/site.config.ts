export type FeatureStatus = 'verified' | 'pilot_validation' | 'compatibility';

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  status: FeatureStatus;
  statusLabel: string;
  badgeNote?: string;
  icon: string;
  span?: 'wide' | 'normal';
}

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
      'Integra WhatsApp mediante código QR directamente en GoHighLevel sobre tu propia infraestructura en Cloudflare y Railway. Pago único de $47 USD en oferta fundador, sin mensualidades de licencia.',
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
        { label: 'LeadConnector ($10/subcuenta + Meta)', pricePerSubaccount: 10 },
        { label: 'WaGHL / Wazzap (~$19/subcuenta)', pricePerSubaccount: 19 },
        { label: 'GoGHL Solo ($29/subcuenta)', pricePerSubaccount: 29 },
      ],
    },
    capacityLimits: {
      defaultSubaccounts: 5,
      defaultWhatsappSlots: 5,
      expandableUpTo: 20,
    },
  },

  /**
   * Configuración preparada para futura integración con pasarela de pagos.
   * Mantener `enabled: false` mientras el sitio esté en revisión comercial previa al lanzamiento.
   */
  checkout: {
    enabled: false,
    provider: 'pending' as 'pending' | 'stripe' | 'lemonsqueezy' | 'hotmart' | 'custom_url',
    checkoutUrl: '',
    stripePaymentLink: '',
    lemonSqueezyUrl: '',
    hotmartUrl: '',
    supportContactUrl: '#preguntas-frecuentes',
    previewNoticeTitle: 'Checkout en preparación previa al lanzamiento',
    previewNoticeBody:
      'La compra directa de la licencia Fundador ($47 USD) se habilitará al finalizar la revisión comercial. La integración de pasarela ya está preparada en la configuración centralizada.',
  },

  navigation: [
    { label: 'Calculadora', href: '#calculadora' },
    { label: 'Producto', href: '#producto' },
    { label: 'Instalación IA', href: '#instalacion-ia' },
    { label: 'Comparativa', href: '#comparativa' },
    { label: 'Oferta $47', href: '#oferta-fundador' },
    { label: 'FAQ', href: '#preguntas-frecuentes' },
  ],

  hero: {
    eyebrow: 'Soberanía tecnológica para agencias GoHighLevel',
    headline: 'Tu WhatsApp. Tu infraestructura. Tus reglas.',
    subtitle:
      'Conecta WhatsApp directamente con GoHighLevel y deja de pagar mensualidades por tu proveedor de WhatsApp QR. Instala tu propio sistema con ayuda de la inteligencia artificial.',
    primaryCta: 'Obtener acceso fundador por $47 USD',
    secondaryCta: 'Calcular tu ahorro real',
    trustPills: [
      'Licencia vitalicia: $47 USD pago único',
      'Sin mensualidades por subcuenta ni por línea',
      'Tu propio Cloudflare + Railway + GHL Marketplace',
    ],
  },

  problem: {
    eyebrow: 'El impuesto invisible al crecimiento de tu agencia',
    title: 'Cada subcuenta nueva con un proveedor externo recorta tu margen para siempre.',
    subtitle:
      'Los proveedores tradicionales de WhatsApp QR cobran entre $15 y $29 USD al mes por cada subcuenta o canal. A medida que sumas clientes, tu factura recurrente crece todos los meses y tus conversaciones pasan por servidores que no controlas.',
    cards: [
      {
        title: 'Alquiler mensual perpetuo',
        metric: '$19 – $29 / mes por subcuenta',
        description:
          'Con 10 clientes conectados pagas entre $1,800 y $3,480 USD al año solo por mantener el puente activo. Si dejas de pagar, pierdes la conexión.',
      },
      {
        title: 'Dependencia de infraestructura ajena',
        metric: 'Cero control operativo',
        description:
          'Tus sesiones, credenciales y tráfico quedan alojados en servidores compartidos de terceros, sin visibilidad real de consumo ni estabilidad.',
      },
      {
        title: 'Fricción para escalar White Label',
        metric: 'Límites comerciales rígidos',
        description:
          'Cobrar un extra o incluir WhatsApp en tus planes de agencia te obliga a trasladar costos por asiento o asumir suscripciones que erosionan tu rentabilidad.',
      },
    ],
  },

  features: [
    {
      id: 'qr-connect',
      title: 'Conexión de WhatsApp mediante QR',
      description:
        'Vincula dispositivos mediante código QR con persistencia cifrada AES-256-GCM en PostgreSQL y bloqueos distribuidos para evitar desconexiones por conflicto.',
      status: 'verified',
      statusLabel: 'Verificado',
      icon: 'qr',
      span: 'wide',
    },
    {
      id: 'bidirectional-conversations',
      title: 'Mensajería bidireccional en GoHighLevel',
      description:
        'Envía y recibe mensajes desde Conversaciones de GoHighLevel como proveedor SMS integrado, con sincronización multi-dispositivo desde el teléfono o WhatsApp Web.',
      status: 'verified',
      statusLabel: 'Verificado',
      icon: 'messages',
      span: 'normal',
    },
    {
      id: 'workflows',
      title: 'Workflows y automatizaciones',
      description:
        'Compatible con disparos nativos de GoHighLevel (Send SMS y Customer Replied), etiquetas automáticas por línea y enrutamiento por prefijo #WA1..#WAN.',
      status: 'verified',
      statusLabel: 'Verificado',
      icon: 'workflow',
      span: 'normal',
    },
    {
      id: 'conversation-ai',
      title: 'Compatibilidad con Conversation AI (canal SMS)',
      description:
        'Integrado mediante el canal SMS de GoHighLevel para operar con bots conversacionales. Validado en entorno piloto; la validación ampliada en instalaciones limpias recientes continúa en curso.',
      status: 'pilot_validation',
      statusLabel: 'Validación ampliada',
      badgeNote: 'Probado en piloto; validación final en instalaciones nuevas en curso',
      icon: 'bot',
      span: 'wide',
    },
    {
      id: 'multi-number',
      title: 'Conexión de múltiples números',
      description:
        'Inicia con 5 líneas WhatsApp configuradas por defecto (ampliables hasta 20 según los recursos de tu servidor), con enrutamiento inteligente por contacto.',
      status: 'verified',
      statusLabel: 'Verificado',
      icon: 'layers',
      span: 'normal',
    },
    {
      id: 'multi-subaccount',
      title: 'Administración de múltiples subcuentas',
      description:
        'Conecta hasta 5 subcuentas iniciales (expandibles hasta 20) con aislamiento estricto por locationId, clasificación Propia/Cliente y roles Dueño o Empleado.',
      status: 'verified',
      statusLabel: 'Verificado',
      icon: 'building',
      span: 'normal',
    },
    {
      id: 'media',
      title: 'Envío y recepción multimedia',
      description:
        'Soporte directo para imágenes (hasta 16 MB), video (hasta 64 MB), documentos (hasta 25 MB) y audios con integración limpia de Media Storage sin saturar tu base de datos.',
      status: 'verified',
      statusLabel: 'Verificado',
      icon: 'image',
      span: 'normal',
    },
    {
      id: 'groups',
      title: 'Gestión de grupos WhatsApp',
      description:
        'Sincroniza grupos y comunidades, publícalos desde GoHighLevel con envío nativo o programado y mantén el buzón 1:1 libre de ruido grupal por defecto.',
      status: 'verified',
      statusLabel: 'Verificado',
      icon: 'users',
      span: 'normal',
    },
    {
      id: 'share-links',
      title: 'Enlaces personalizados para clientes',
      description:
        'Genera portales privados /connect/:token con tu marca White Label y PIN opcional para que cada cliente escanee su QR sin acceder a tu panel administrativo.',
      status: 'verified',
      statusLabel: 'Verificado',
      icon: 'link',
      span: 'normal',
    },
    {
      id: 'embedded-panel',
      title: 'Panel integrado en GoHighLevel',
      description:
        'Página integrada en el menú lateral de GoHighLevel con métricas, registros por origen, edición (15 min), eliminación (48 h) y pruebas de envío.',
      status: 'verified',
      statusLabel: 'Verificado',
      icon: 'layout',
      span: 'normal',
    },
    {
      id: 'white-label',
      title: 'Personalización White Label',
      description:
        'Adapta nombre comercial, subtítulo, logotipo, modo día/nocturno y paleta cromática tanto en el panel dentro de GHL como en los portales de conexión y alertas.',
      status: 'verified',
      statusLabel: 'Verificado',
      icon: 'palette',
      span: 'normal',
    },
    {
      id: 'infra-monitor',
      title: 'Monitoreo de consumo de infraestructura',
      description:
        'Visualiza el consumo del Workspace y del proyecto de Railway directamente desde tu panel en GoHighLevel, con caché en Cloudflare D1 y límites configurables.',
      status: 'verified',
      statusLabel: 'Verificado',
      icon: 'activity',
      span: 'normal',
    },
    {
      id: 'auto-reconnect',
      title: 'Reconexión automática de sesiones',
      description:
        'Política persistente con backoff exponencial y reintentos cada 2 minutos tras reinicios o caídas transitorias, protegiendo credenciales sin pedir QR innecesariamente.',
      status: 'verified',
      statusLabel: 'Verificado',
      icon: 'refresh',
      span: 'normal',
    },
    {
      id: 'notification-center',
      title: 'Centro de notificaciones',
      description:
        'Monitor autónomo cada 5 minutos desde Cloudflare Workers hacia Webhooks internos de GoHighLevel (email, push y notificación interna) para alertar caídas o renovaciones QR.',
      status: 'verified',
      statusLabel: 'Verificado',
      icon: 'bell',
      span: 'normal',
    },
    {
      id: 'interactive-builder',
      title: 'Constructor de mensajes interactivos',
      description:
        'Editor visual con vista previa en tiempo real para encuestas nativas (#poll, verificado) y formatos interactivos en 1:1 (#btn, #list, #carousel), sujetos a compatibilidad de WhatsApp.',
      status: 'compatibility',
      statusLabel: 'Según compatibilidad WA',
      badgeNote: 'Encuestas nativas verificadas; botones/listas/carruseles 1:1 experimentales bajo flags',
      icon: 'sparkles',
      span: 'wide',
    },
  ] satisfies FeatureItem[],

  installer: {
    eyebrow: 'Instalación guiada con inteligencia artificial',
    title: 'No necesitas ser programador. Tu asistente de IA realiza la instalación contigo.',
    subtitle:
      'El Instalador Inteligente coordina la configuración técnica de tu infraestructura y verifica cada paso desde una interfaz visual local en tu computadora.',
    steps: [
      {
        step: '01',
        title: 'Descarga el instalador',
        description:
          'Obtén el paquete oficial firmado y descomprímelo en una carpeta dedicada de tu equipo (Windows o macOS).',
      },
      {
        step: '02',
        title: 'Abre la carpeta en tu asistente IA',
        description:
          'Ábrela en Google Antigravity, OpenAI Codex o Claude Code y escribe "Instalar WhatsApp IS" para iniciar el Centro de Instalación.',
      },
      {
        step: '03',
        title: 'Autoriza tus propias cuentas',
        description:
          'Prepara o autoriza tus cuentas de Cloudflare, Railway y GoHighLevel Marketplace. Los inicios de sesión, 2FA y permisos OAuth requieren tu confirmación directa como propietario.',
      },
      {
        step: '04',
        title: 'Accede desde GoHighLevel y vincula',
        description:
          'Al llegar al 100%, abres el panel directamente dentro de GoHighLevel, escaneas tu código QR y comienzas a operar.',
      },
    ],
  },

  ecosystem: {
    eyebrow: 'Ecosistema de mejora continua',
    title: 'Un instalador diseñado para mejorar con cada instalación.',
    subtitle:
      'Separamos estrictamente la ejecución local segura, la recuperación de fallos conocidos y el análisis diagnóstico opcional con privacidad por diseño.',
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
        tag: 'Disponible en el instalador',
        status: 'active',
        description:
          'Orquesta las 7 etapas de despliegue hacia tus cuentas de Cloudflare, Railway y GoHighLevel, resguarda secretos en la bóveda cifrada de tu sistema operativo y verifica cada recurso antes de avanzar.',
      },
      {
        name: 'Self-Healing Engine',
        tag: 'Motor local en estabilización (RC)',
        status: 'stabilizing',
        description:
          'Clasifica errores conocidos con huella anonimizada y aplica únicamente recetas declarativas locales permitidas y reversibles (checkpoints + verificación funcional). La ejecución remota de catálogos permanece desactivada.',
      },
      {
        name: 'Intelligence Center',
        tag: 'Telemetría técnica opcional (opt-in)',
        status: 'optin',
        description:
          'Desactivado por defecto. Si decides activarlo, comparte únicamente códigos de error técnicos y métricas sanitizadas (nunca chats, teléfonos ni credenciales) para priorizar correcciones en nuevas versiones.',
      },
    ],
  },

  comparison: [
    {
      criterion: 'Modelo de licencia',
      whatsappIs: '$47 USD pago único (Oferta Fundador)',
      monthlyQrProviders: '$15 a $29 USD / mes recurrentes',
      officialMetaApi: '$10 USD / mes GHL + tarifas por mensaje Meta',
      evolutionApiManual: 'Open Source ($0), requiere desarrollo propio',
    },
    {
      criterion: 'Infraestructura',
      whatsappIs: '100% propia (tu Cloudflare + tu Railway)',
      monthlyQrProviders: 'Servidores compartidos del proveedor',
      officialMetaApi: 'Servidores de Meta / LeadConnector',
      evolutionApiManual: 'VPS propio administrado manualmente',
    },
    {
      criterion: 'Independencia tecnológica',
      whatsappIs: 'Total: operas sin depender de Idea Sintética',
      monthlyQrProviders: 'Baja: si cancelas o suben precios pierdes el servicio',
      officialMetaApi: 'Sujeta a aprobación, plantillas y reglas Meta',
      evolutionApiManual: 'Alta, pero con mantenimiento técnico constante',
    },
    {
      criterion: 'Costos por subcuenta',
      whatsappIs: '$0 de licencia por subcuenta (5 base, hasta 20)',
      monthlyQrProviders: 'Cobro adicional mensual por cada subcuenta',
      officialMetaApi: '$10 USD/mes adicionales por subcuenta',
      evolutionApiManual: 'Según capacidad del VPS y middleware',
    },
    {
      criterion: 'Personalización White Label',
      whatsappIs: 'Completa en panel GHL, /connect/:token y alertas',
      monthlyQrProviders: 'Limitada o reservada a planes agencia altos',
      officialMetaApi: 'Estándar de LeadConnector / GHL',
      evolutionApiManual: 'Solo si programas tu propio panel',
    },
    {
      criterion: 'Control de los datos',
      whatsappIs: 'Tus bases D1 y PostgreSQL, tus credenciales cifradas',
      monthlyQrProviders: 'Tráfico y sesiones bajo custodia de terceros',
      officialMetaApi: 'Procesado por Meta y GoHighLevel',
      evolutionApiManual: 'En tu servidor VPS',
    },
    {
      criterion: 'Integración con GoHighLevel',
      whatsappIs: 'Nativa: Conversaciones, Workflows, SIDE_NAV y Grupos',
      monthlyQrProviders: 'Integrada vía app Marketplace',
      officialMetaApi: 'Nativa oficial dentro de GoHighLevel',
      evolutionApiManual: 'Manual vía webhooks + n8n/Make o código',
    },
    {
      criterion: 'Actualizaciones e instalación',
      whatsappIs: 'Instalador inteligente con IA + actualizaciones incluidas',
      monthlyQrProviders: 'Gestionado por el proveedor mientras pagues',
      officialMetaApi: 'Gestionado por GoHighLevel y Meta',
      evolutionApiManual: 'Manual vía Docker, terminal y parches',
    },
    {
      criterion: 'Escalabilidad de líneas',
      whatsappIs: '5 líneas por defecto, ampliables hasta 20 según recursos',
      monthlyQrProviders: 'Limitada al plan mensual contratado',
      officialMetaApi: 'Escalable según límites de verificación Meta',
      evolutionApiManual: 'Limitada a RAM/CPU del VPS configurado',
    },
  ] satisfies CompetitorComparisonRow[],

  founderOffer: {
    eyebrow: 'Oferta especial de fundador',
    title: 'Una sola inversión para recuperar el control de tu mensajería.',
    priceUsd: 47,
    badge: 'Pago único · Oferta Fundador',
    ctaLabel: 'Obtener acceso fundador por $47 USD',
    included: [
      'Licencia de software WhatsApp IS de por vida (pago único)',
      'Actualizaciones futuras del sistema incluidas',
      'Instalador Inteligente compatible con Antigravity, Codex y Claude Code',
      'Capacidad base de 5 subcuentas y 5 números WhatsApp (ampliable hasta 20)',
      'Panel White Label integrado en GoHighLevel y enlaces privados /connect/:token',
      'Gestión de grupos, constructor interactivo y centro de notificaciones',
    ],
    externalCostsNote:
      'La licencia de $47 USD cubre el software y su instalador. Para operar en producción utilizas tus propias cuentas externas: Cloudflare Workers + D1 cuenta con plan gratuito amplio para el enrutador, y Railway permite iniciar con plan Trial/Free bajo sus condiciones (con suspensión por inactividad en Free) o pasar al plan Hobby desde ~$5 USD/mes para operación continua 24/7 según tus recursos consumidos.',
  },

  faqs: [
    {
      question: '¿Qué incluye exactamente el pago único de $47 USD y qué NO incluye?',
      answer:
        'El pago único de $47 USD incluye la licencia vitalicia del software WhatsApp IS, sus actualizaciones y el Instalador Inteligente guiado por IA. No incluye los servicios de terceros donde alojas tu propia infraestructura (tu cuenta de GoHighLevel, tu cuenta de Cloudflare y tu cuenta de Railway), los cuales contratas y controlas directamente.',
    },
    {
      question: '¿Railway es completamente gratuito para cualquier volumen de mensajes o líneas?',
      answer:
        'No. Es importante ser transparentes: Cloudflare Workers y D1 ofrecen un plan gratuito muy generoso para el enrutador, mientras que Railway ofrece un periodo Trial inicial y un plan Free con créditos limitados que suspende servicios tras unos minutos de inactividad. Para mantener tus sesiones de WhatsApp activas 24/7 sin suspensiones, recomendamos considerar el plan Hobby de Railway desde ~$5 USD/mes de base, el cual escala según el número de líneas, RAM y tráfico que manejes.',
    },
    {
      question: '¿Necesito saber programar o usar terminal para instalarlo?',
      answer:
        'No necesitas programar. Descargas el instalador, abres la carpeta en un asistente compatible (Antigravity, Codex o Claude Code) y sigues el Centro de Instalación Inteligente en tu navegador. Los únicos pasos manuales que siempre harás tú son iniciar sesión y autorizar tus propias cuentas (Cloudflare, Railway, GoHighLevel Marketplace y OAuth) por seguridad.',
    },
    {
      question: '¿Esta conexión reemplaza o es lo mismo que la API oficial de WhatsApp Business?',
      answer:
        'No. WhatsApp IS conecta tus números mediante código QR (dispositivos vinculados). No corresponde a la API oficial de WhatsApp Business de Meta. Esto evita costos por conversación y aprobación de plantillas, pero implica que tu operación está sujeta a las condiciones de uso, límites anti-spam y políticas de WhatsApp.',
    },
    {
      question: '¿Funciona con Conversation AI de GoHighLevel?',
      answer:
        'WhatsApp IS opera como proveedor SMS dentro de GoHighLevel, lo que permite enrutar conversaciones hacia automatizaciones y bots conversacionales. La compatibilidad mediante canal SMS fue validada en entorno piloto; la validación completa sobre instalaciones limpias independientes de las últimas versiones se encuentra en curso y lo comunicamos con total transparencia.',
    },
    {
      question: '¿Cuántas subcuentas y números de WhatsApp puedo conectar?',
      answer:
        'Por defecto la configuración inicial habilita hasta 5 subcuentas de GoHighLevel y hasta 5 conexiones de WhatsApp simultáneas, y puede ampliarse hasta 20 subcuentas y 20 líneas mediante configuración de capacidad, siempre dimensionando la memoria y CPU de tu contenedor en Railway acorde a esa carga.',
    },
    {
      question: '¿Los botones, listas y carruseles funcionan en todos los chats?',
      answer:
        'Las encuestas nativas (#poll) están verificadas en chats 1:1 y grupos. Los formatos interactivos en 1:1 como botones (#btn), listas (#list) y carruseles (#carousel) están disponibles mediante flags experimentales y dependen de la compatibilidad vigente de WhatsApp Web/móvil en cada momento.',
    },
    {
      question: '¿Idea Sintética tiene acceso a mis conversaciones o a las de mis clientes?',
      answer:
        'No. Al instalarse bajo arquitectura BYOC (Bring Your Own Cloud), el Bridge y la base de datos viven dentro de tu propia cuenta de Railway y tu propio Cloudflare Worker/D1. Si activas opcionalmente la telemetría del instalador (desactivada por defecto), únicamente envía códigos técnicos de error sin chats, teléfonos ni credenciales.',
    },
  ] satisfies FaqItem[],

  legal: {
    qrDisclaimer:
      'Aviso importante: WhatsApp IS utiliza conexión mediante código QR (dispositivos vinculados) y no corresponde a la API oficial de WhatsApp Business. Su uso está sujeto a las condiciones, políticas anti-spam y restricciones técnicas propias de WhatsApp.',
    trademarkNote:
      'Idea Sintética es independiente de Meta Platforms, Inc., GoHighLevel, Cloudflare y Railway. Los nombres comerciales mencionados pertenecen a sus respectivos propietarios.',
    copyright: `© ${new Date().getFullYear()} Idea Sintética — WhatsApp IS. Todos los derechos reservados.`,
  },
} as const;
