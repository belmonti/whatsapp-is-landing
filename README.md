# WhatsApp IS — Landing Page Comercial

Landing page comercial de **WhatsApp IS** (desarrollado por **Idea Sintética**), diseñada con **Astro 5 + Tailwind CSS v4** para máxima velocidad de carga, SEO técnico y mantenimiento centralizado.

> **Estado actual:** Versión de revisión comercial previa al lanzamiento. No incluye despliegue en Cloudflare, conexión de dominios ni pasarela de pagos activa.

---

## Estructura del Proyecto

```text
WHATSAPP-IS-LANDING/
├── public/
│   └── favicon.svg
├── src/
│   ├── config/
│   │   └── site.config.ts        # Fuente única de textos, precios, enlaces, FAQ y checkout
│   ├── components/
│   │   ├── Navbar.astro
│   │   ├── HeroSection.astro
│   │   ├── ProblemSection.astro
│   │   ├── SavingsCalculator.astro
│   │   ├── ProductShowcase.astro
│   │   ├── FeaturesBento.astro
│   │   ├── AiInstallerSection.astro
│   │   ├── SelfHealingSection.astro
│   │   ├── ComparisonTable.astro
│   │   ├── InfrastructureSection.astro
│   │   ├── FounderOfferSection.astro
│   │   ├── FaqSection.astro
│   │   └── FinalCtaFooter.astro
│   ├── layouts/
│   │   └── Layout.astro          # SEO, OpenGraph, Schema.org y modal de checkout preparado
│   ├── pages/
│   │   └── index.astro           # Composición de las 12 secciones
│   └── styles/
│       └── global.css            # Tokens de diseño, retícula técnica y animaciones suaves
├── astro.config.mjs
└── package.json
```

---

## Cómo editar textos, precios y enlaces comerciales

Todo el contenido comercial se administra desde [`src/config/site.config.ts`](./src/config/site.config.ts):

- **Precios y calculadora (`SITE_CONFIG.pricing`)**: `founderPriceUsd`, valores iniciales de la calculadora y presets de mercado.
- **Funcionalidades (`SITE_CONFIG.features`)**: incluye etiqueta de estado verificable (`verified`, `pilot_validation`, `compatibility`).
- **Comparativa (`SITE_CONFIG.comparison`)** y **Preguntas frecuentes (`SITE_CONFIG.faqs`)**.

### Activar pasarela de pagos en el futuro

En `SITE_CONFIG.checkout`:

```ts
checkout: {
  enabled: true,
  provider: 'stripe', // 'stripe' | 'lemonsqueezy' | 'hotmart' | 'custom_url'
  checkoutUrl: 'https://buy.stripe.com/tu-enlace',
  ...
}
```

Mientras `enabled` sea `false`, los botones `[data-checkout-trigger]` abren el modal informativo `#checkout-preview-modal` sin realizar cobros.

---

## Comandos locales

```bash
npm install
npm run dev      # Servidor local de desarrollo
npm run build    # Compilación estática en dist/
npm run preview  # Vista previa de producción
```
