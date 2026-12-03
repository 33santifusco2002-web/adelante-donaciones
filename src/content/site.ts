/**
 * CONTENIDO CENTRALIZADO DE LA PÁGINA DE DONACIONES DE ADELANTE
 *
 * Todos los textos, montos, cifras y datos de la organización viven acá.
 * Cada dato marcado con `// PENDIENTE` todavía no fue confirmado por Adelante:
 * es un valor de ejemplo y hay que reemplazarlo antes de publicar.
 *
 * Los montos van en pesos argentinos, sin puntos ni símbolos (20000, no "$20.000").
 */

import { formatARS } from "@/lib/format";

export type Frequency = "mensual" | "unica";

export type AmountOption = {
  value: number;
  /** Muestra la etiqueta "Más elegido" y lo preselecciona. */
  featured?: boolean;
};

/**
 * Reparto de cada donación entre los programas, según el informe de Prácticas
 * (distribución del costo de los programas relevados). Deben sumar 100.
 */
export const fundSplit = [
  { program: "Primero ABC 123", percent: 65, what: "el apoyo escolar de Primero ABC 123", color: "#0F2E1B" },
  { program: "Jornadas Recreativas", percent: 27, what: "las jornadas deportivas y recreativas con merienda", color: "#0B7A1E" },
  { program: "Adelante Futuro", percent: 8, what: "los talleres de Adelante Futuro", color: "#FFCC00" },
];

const share = (amount: number, percent: number) => formatARS(Math.round((amount * percent) / 100));

/** Texto corto debajo de cada monto. */
export const impactShort = (amount: number) => `${share(amount, fundSplit[0].percent)} al apoyo escolar`;

/**
 * Frase de impacto que cambia con el monto: reparte el aporte según fundSplit.
 * PENDIENTE: cuando exista el costo por beneficiario, sumar equivalencias
 * concretas (ej.: "un chico en apoyo escolar durante un mes").
 */
export const impactLong = (amount: number, frequency: Frequency) => {
  const [a, b, c] = fundSplit.map((p) => share(amount, p.percent));
  const period = frequency === "mensual" ? " por mes" : "";
  return `Con ${formatARS(amount)}${period}, ${a} sostienen ${fundSplit[0].what}, ${b} ${fundSplit[1].what} y ${c} ${fundSplit[2].what}.`;
};

export const org = {
  name: "Adelante",
  legalName: "Asociación Civil Adelante",
  tagline: "Trabajo, educación y urbanización en los barrios de Mar del Plata",
  // Datos confirmados
  address: "Vieytes 1570, Mar del Plata, General Pueyrredon, Buenos Aires (7600)",
  whatsapp: "+54 9 223 656 7231",
  whatsappLink: "https://wa.me/5492236567231",
  instagram: "@adelante.mdp",
  instagramLink: "https://www.instagram.com/adelante.mdp/",
  website: "https://adelante.org.ar",
  families: 300,
  neighborhoods: 4,
  // PENDIENTE: confirmar e-mail de contacto
  email: "contacto@adelante.org.ar",
  cuit: "30-71649457-4",
  // PENDIENTE: número de personería jurídica (DPPJ)
  personeria: "a confirmar",
  // PENDIENTE: ¿la donación es deducible de Ganancias? (art. 81 inc. c, exención AFIP/ARCA)
  deducible: null as boolean | null,
  volunteers: 120,
  founded: 2016,
  /** Años de trabajo, calculados desde la fundación. */
  get years() {
    return new Date().getFullYear() - this.founded;
  },
};

export const seo = {
  title: "Doná a Adelante | 300 familias de Mar del Plata siguen adelante",
  description:
    "Con tu aporte mensual o único, Adelante acompaña a más de 300 familias en 4 barrios de Mar del Plata con trabajo, educación y urbanización. Doná en 1 minuto con Mercado Pago.",
  ogImage: "/og.jpg",
};

export const demoBanner = "Boceto de propuesta – datos de ejemplo";

export const header = {
  manageLink: "Gestionar o dar de baja mi aporte",
};

export const hero = {
  eyebrow: "Asociación Civil · Mar del Plata",
  title: "Con tu aporte, 300 familias de Mar del Plata siguen adelante",
  subtitle: "Acompañamos a chicos y familias de 4 barrios con educación, trabajo y urbanización.",
  // Reemplazar /public/hero.jpg por una foto real del trabajo en los barrios.
  imageAlt: "Chicos y voluntarios de Adelante en una actividad en el barrio",
};

export const donation = {
  sectionTitle: "Sumate con tu aporte",
  stepLabel: (step: 1 | 2) => `Paso ${step} de 2`,
  step1Title: "Tu aporte",
  step2Title: "Tus datos",
  frequencyLegend: "¿Cada cuánto querés aportar?",
  frequencyLabels: {
    mensual: "Mensual",
    unica: "Una sola vez",
  } as Record<Frequency, string>,
  frequencyHint: "Recomendado",
  amountLegend: "Elegí un monto",
  featuredBadge: "Más elegido",
  otherAmountLabel: "Otro monto",
  otherAmountPlaceholder: "Ingresá el monto",
  // PENDIENTE: monto mínimo para "Otro monto" (provisorio)
  minAmount: 3000,

  // Montos mensuales: CONFIRMADOS. El impacto se calcula con fundSplit (impactShort / impactLong).
  amounts: {
    mensual: [{ value: 5000 }, { value: 10000 }, { value: 20000, featured: true }, { value: 40000 }],
    // PENDIENTE: montos de donación única (provisorios)
    unica: [{ value: 10000 }, { value: 25000, featured: true }, { value: 50000 }, { value: 100000 }],
  } satisfies Record<Frequency, AmountOption[]>,

  // Botón "Doná desde el exterior": queda oculto hasta habilitar PayPal.
  abroad: {
    // PENDIENTE: poner en true cuando la cuenta de PayPal esté habilitada y cargar la URL.
    enabled: false,
    label: "Doná desde el exterior",
    url: "", // PENDIENTE: link de donación de PayPal
  },

  continueButton: (amount: string, frequency: Frequency) =>
    frequency === "mensual" ? `Continuar con ${amount} por mes` : `Continuar con ${amount}`,
  donateButton: (amount: string, frequency: Frequency) =>
    frequency === "mensual" ? `Donar ${amount} por mes` : `Donar ${amount}`,
  backButton: "Volver",
  fields: {
    name: "Nombre",
    email: "E-mail",
    emailHint: "Te mandamos el comprobante acá.",
    phone: "Celular (opcional)",
    phoneHint: "Solo para avisarte si hay algún problema con tu aporte.",
    newsletter: "Quiero recibir novedades de Adelante",
  },
  security: "Pago 100% seguro con Mercado Pago",
  cancelAnytime: "Podés cancelar tu aporte mensual cuando quieras",
  processing: "Te estamos llevando a Mercado Pago…",
  processingDemo: "Procesando tu aporte…",
  transfer: {
    toggle: "Prefiero transferir",
    title: "Transferencia bancaria",
    // PENDIENTE: alias y CBU de la cuenta de la Asociación
    alias: "a confirmar",
    cbu: "a confirmar",
    holder: "Asociación Civil Adelante",
    note: "Cuando transfieras, mandanos el comprobante por WhatsApp así te agradecemos.",
    copy: "Copiar",
    copied: "¡Copiado!",
  },
  errors: {
    minAmount: (min: string) => `El monto mínimo es ${min}.`,
    amountRequired: "Elegí o ingresá un monto.",
    nameRequired: "Contanos tu nombre.",
    emailInvalid: "Revisá el e-mail: parece que falta algo (ej.: nombre@gmail.com).",
    phoneInvalid: "Revisá el celular: usá solo números (ej.: 223 555 1234).",
    generic:
      "No pudimos conectar con Mercado Pago. Tus datos siguen cargados: probá de nuevo en unos segundos o escribinos por WhatsApp.",
  },
};

export const impactBar = {
  title: "Nuestro trabajo en números",
  items: [
    { value: `${org.families}+`, label: "familias acompañadas" },
    { value: `${org.neighborhoods}`, label: "barrios de la periferia" },
    { value: `${org.volunteers}+`, label: "voluntarios" },
    { value: `${org.years}`, label: `años de trabajo (desde ${org.founded})` },
  ],
};

// Programas costeados en el informe de Prácticas.
// PENDIENTE: descripción ampliada, alcance (sin inventar beneficiarios) y fotos reales.
export const programs = {
  eyebrow: "Programas",
  intro: "Tu aporte se reparte entre los tres programas que sostiene Adelante en los barrios.",
  title: "Tu aporte llega a tres programas",
  items: [
    {
      id: "primero-abc-123",
      name: "Primero ABC 123",
      image: "/programas/primero-abc-123.jpg",
      imageAlt: "Espacio de apoyo escolar de Primero ABC 123",
      description: "Apoyo escolar para chicos de los barrios.",
      details: "Edades, frecuencia y alcance: a confirmar",
      share: 65,
    },
    {
      id: "jornadas-recreativas",
      name: "Jornadas Recreativas",
      image: "/programas/jornadas-recreativas.jpg",
      imageAlt: "Jornada deportiva y recreativa en el barrio",
      description: "Jornadas deportivas y recreativas con merienda.",
      details: "Frecuencia y alcance: a confirmar",
      share: 27,
    },
    {
      id: "adelante-futuro",
      name: "Adelante Futuro",
      image: "/programas/adelante-futuro.jpg",
      imageAlt: "Taller para adolescentes de Adelante Futuro",
      description: "Talleres para adolescentes.",
      details: "Temáticas, frecuencia y alcance: a confirmar",
      share: 8,
    },
  ],
};

// PENDIENTE: testimonios reales (con nombre de pila, foto y autorización). No se inventan.
export const testimonials = {
  eyebrow: "Voces del barrio",
  title: "Lo que nos cuentan",
  note: "Testimonios a confirmar",
  items: [
    { name: "Nombre a confirmar", role: "Primero ABC 123", image: "/testimonios/1.jpg", quote: "Testimonio a confirmar con Adelante." },
    { name: "Nombre a confirmar", role: "Jornadas Recreativas", image: "/testimonios/2.jpg", quote: "Testimonio a confirmar con Adelante." },
    { name: "Nombre a confirmar", role: "Adelante Futuro", image: "/testimonios/3.jpg", quote: "Testimonio a confirmar con Adelante." },
  ],
};

// Datos del informe de Prácticas (Objetivo 3).
export const transparency = {
  eyebrow: "Transparencia",
  title: "En qué usamos cada peso",
  intro: "Distribución del costo de los programas relevados:",
  phrase:
    "De cada $100 que donás, $65 sostienen el apoyo escolar de Primero ABC 123, $27 las jornadas deportivas y recreativas con merienda y $8 los talleres de Adelante Futuro.",
  items: fundSplit.map((p) => ({ label: p.program, percent: p.percent, color: p.color })),
  sroi: {
    value: "$47",
    text: "Cada peso invertido en Adelante Futuro genera un valor social estimado de $47 (SROI 47,22:1).",
  },
  reportLabel: "Ver informe de costos e impacto",
  // PENDIENTE: URL del informe de costos e impacto. Mientras esté vacía se muestra "(enlace a confirmar)".
  reportUrl: "",
};

export const faq = {
  eyebrow: "Preguntas frecuentes",
  title: "Antes de donar",
  items: [
    {
      q: "¿Es seguro?",
      a: "Sí. El pago lo procesa Mercado Pago: nosotros nunca vemos ni guardamos los datos de tu tarjeta o cuenta.",
    },
    {
      q: "¿Cómo cancelo mi aporte?",
      a: "Cuando quieras, en un minuto: desde la app de Mercado Pago (Suscripciones) o completando el formulario de baja. Sin llamados ni trámites.",
    },
    {
      q: "¿Recibo comprobante?",
      a: "Sí. Mercado Pago te manda el comprobante por e-mail cada vez que se acredita tu aporte.",
    },
    {
      // PENDIENTE: confirmar situación impositiva
      q: "¿Es deducible de Ganancias?",
      a: "Estamos confirmando la exención ante ARCA. Si tu aporte es deducible, te enviamos el certificado para tu declaración jurada.",
    },
    {
      q: "¿Puedo donar desde el exterior?",
      // PENDIENTE: verificar si Mercado Pago acepta tarjetas extranjeras / habilitar PayPal
      a: "Estamos habilitando una opción para donar desde el exterior. Mientras tanto, escribinos y te indicamos cómo hacerlo.",
    },
  ],
};

export const footer = {
  links: [
    { label: "Términos y condiciones", href: "#" }, // PENDIENTE
    { label: "Política de privacidad", href: "#" }, // PENDIENTE
    { label: "Dar de baja mi aporte", href: "/baja" },
  ],
};

export const trust = {
  // Requiere aval de la cátedra antes de activarlo (poner en true).
  showUniversityCredit: false,
  universityCredit: "Proyecto desarrollado con estudiantes de la FCEyS – UNMDP",
};

export const sticky = { label: "Donar ahora" };

export const thanks = {
  title: (name: string) => (name ? `¡Gracias, ${name}!` : "¡Gracias por tu aporte!"),
  body: (amount: string, frequency: Frequency) =>
    frequency === "mensual"
      ? `Tu aporte de ${amount} por mes ya es parte de Adelante.`
      : `Tu aporte de ${amount} ya es parte de Adelante.`,
  receipt: "En unos minutos te llega el comprobante de Mercado Pago a tu e-mail.",
  shareTitle: "¿Nos ayudás a llegar a más gente?",
  shareButton: "Compartir por WhatsApp",
  shareText: (url: string) =>
    `Acabo de sumarme a Adelante, que acompaña a más de 300 familias de Mar del Plata. Si podés, sumate vos también: ${url}`,
  monthlyInvite: {
    title: "¿Y si lo hacés todos los meses?",
    body: "Un aporte mensual, aunque sea chico, nos permite planificar el año y sostener los programas.",
    button: (amount: string) => `Aportar ${amount} por mes`,
  },
  backHome: "Volver al inicio",
};

export const pending = {
  title: "Tu pago está pendiente",
  body: "Mercado Pago todavía está procesando tu pago (pasa con algunos medios como efectivo o transferencia). Te avisamos por e-mail cuando se acredite.",
};

export const failed = {
  title: "El pago no se pudo completar",
  body: "No se te cobró nada. Puede pasar si la tarjeta fue rechazada o si se cerró la ventana. Tus datos siguen cargados: probá de nuevo o con otro medio de pago.",
  retry: "Volver a intentar",
};

export const unsubscribe = {
  title: "Gestionar o dar de baja tu aporte",
  intro: "Sin trabas: podés cancelar tu aporte mensual cuando quieras, de cualquiera de estas dos formas.",
  optionMp: {
    title: "Desde Mercado Pago (inmediato)",
    steps: [
      "Entrá a la app o web de Mercado Pago.",
      "Andá a Tu perfil → Suscripciones.",
      "Elegí “Adelante” y tocá Cancelar suscripción.",
    ],
    link: "https://www.mercadopago.com.ar/subscriptions",
    linkLabel: "Ir a mis suscripciones",
  },
  optionForm: {
    title: "Pedíselo a Adelante",
    body: "Dejanos el e-mail con el que donás y lo damos de baja nosotros en 48 horas hábiles.",
    email: "E-mail con el que donás",
    reason: "¿Nos contás por qué? (opcional)",
    submit: "Pedir la baja",
    success: "Listo, recibimos tu pedido. Te confirmamos la baja por e-mail en 48 horas hábiles. ¡Gracias por haber sido parte!",
    error: "No pudimos enviar el pedido. Probá de nuevo o escribinos por WhatsApp.",
  },
};
