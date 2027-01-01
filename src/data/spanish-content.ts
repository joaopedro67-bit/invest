type Section = {
  slug: string;
  title: string;
  description: string;
  icon: string;
  indexable: boolean;
  equivalents?: { pt?: string; en?: string };
};

export const spanishSections: Section[] = [
  {
    slug: "calculadoras",
    title: "Calculadoras y simuladores gratuitos",
    description:
      "Encuentra simuladores de ahorro, préstamos, construcción, ganadería y costos agrícolas. Filtra por tema y abre una calculadora gratuita.",
    icon: "calculadoras",
    indexable: true,
  },
  {
    slug: "buscar",
    title: "Buscar herramientas y guías",
    description: "Busca calculadoras, definiciones y lecciones en español.",
    icon: "busca",
    indexable: false,
  },
  {
    slug: "academia-financiera",
    title: "Academia Financiera",
    description:
      "Aprende a organizar un presupuesto, comparar créditos y entender el interés compuesto con ejemplos, preguntas y calculadoras gratuitas.",
    icon: "guias",
    indexable: true,
    equivalents: { pt: "academia-financeira/", en: "en/financial-academy/" },
  },
  {
    slug: "diccionario-financiero",
    title: "Diccionario financiero",
    description:
      "Consulta definiciones y ejemplos de interés compuesto, inflación, rentabilidad, liquidez, amortización y otros conceptos financieros.",
    icon: "glossario",
    indexable: true,
    equivalents: { pt: "glossario/", en: "en/glossary/" },
  },
  {
    slug: "indicadores-economicos",
    title: "Indicadores económicos",
    description:
      "Encuentra la fuente oficial del IPC, INPC o CPI de tu país y aprende a distinguir variación mensual, interanual y acumulada.",
    icon: "selic",
    indexable: true,
  },
  {
    slug: "centro-del-inversor",
    title: "Centro del Inversor",
    description:
      "Consulta fichas oficiales de activos y aprende a comparar comisiones, concentración y divisa antes de interpretar la rentabilidad.",
    icon: "juros-compostos",
    indexable: true,
  },
  {
    slug: "mis-finanzas",
    title: "Mis Finanzas",
    description:
      "Registra ingresos y gastos, revisa el presupuesto mensual y exporta una copia de tus datos. El panel funciona localmente en tu navegador.",
    icon: "orcamento-mensal",
    indexable: true,
    equivalents: { pt: "minhas-financas/", en: "en/my-finances/" },
  },
  {
    slug: "panel",
    title: "Panel de Mis Finanzas",
    description:
      "Organiza los ingresos, gastos, metas y vencimientos almacenados en tu navegador.",
    icon: "orcamento-mensal",
    indexable: false,
    equivalents: { pt: "painel/", en: "en/dashboard/" },
  },
  {
    slug: "sobre",
    title: "Sobre Simula e Poupa",
    description:
      "Conoce el proyecto, su metodología editorial y los límites de las calculadoras gratuitas de Simula e Poupa.",
    icon: "sobre",
    indexable: true,
    equivalents: { pt: "sobre/", en: "en/about/" },
  },
  {
    slug: "contacto",
    title: "Contacto",
    description:
      "Contacta con el equipo de Simula e Poupa para informar de errores, problemas de accesibilidad o sugerencias de mejora.",
    icon: "contato",
    indexable: true,
    equivalents: { pt: "contato/", en: "en/contact/" },
  },
  {
    slug: "privacidad",
    title: "Política de privacidad",
    description:
      "Consulta qué guarda el navegador, cuándo se activa Analytics y cómo cambiar tus preferencias de privacidad.",
    icon: "privacidade",
    indexable: true,
    equivalents: { pt: "privacidade/", en: "en/privacy/" },
  },
  {
    slug: "terminos-de-uso",
    title: "Términos de uso",
    description:
      "Consulta las condiciones de uso y los límites de las estimaciones y de los datos publicados por Simula e Poupa.",
    icon: "termos-de-uso",
    indexable: true,
    equivalents: { pt: "termos-de-uso/", en: "en/terms/" },
  },
  {
    slug: "derechos-de-autor",
    title: "Derechos de autor",
    description:
      "Consulta cómo citar, compartir o solicitar permiso para reutilizar materiales de Simula e Poupa.",
    icon: "direitos-autorais",
    indexable: true,
    equivalents: { pt: "direitos-autorais/", en: "en/copyright/" },
  },
];

export const glossary = [
  [
    "Amortización",
    "Crédito",
    "Parte de un pago que reduce el capital pendiente de una deuda.",
    "Si pagas 300 y 70 corresponden a intereses, amortizas 230 antes de considerar comisiones.",
  ],
  [
    "Capitalización",
    "Ahorro",
    "Proceso por el que los intereses se suman al saldo y pueden producir nuevos intereses.",
    "Con 1.000 al 5 % por año, el segundo año comienza con 1.050 si no hubo retiros.",
  ],
  [
    "Costo de oportunidad",
    "Planificación",
    "Beneficio de la mejor alternativa viable que se deja de elegir.",
    "Compara el ahorro en intereses de amortizar un préstamo con el rendimiento y el riesgo de mantener el dinero invertido.",
  ],
  [
    "Diversificación",
    "Inversión",
    "Reparto de exposiciones entre activos, regiones o sectores para reducir el efecto de una pérdida concentrada.",
    "Dos fondos de tecnología pueden compartir muchas empresas, aunque sus nombres sean distintos.",
  ],
  [
    "Flujo de caja",
    "Planificación",
    "Entradas y salidas de dinero durante un período.",
    "Una factura emitida en abril y cobrada en mayo afecta el efectivo de mayo.",
  ],
  [
    "Inflación",
    "Economía",
    "Aumento general del nivel de precios medido con una cesta de referencia.",
    "Si una cesta pasa de 200 a 210, la variación de ese conjunto es del 5 %.",
  ],
  [
    "Interés compuesto",
    "Ahorro",
    "Cálculo de intereses sobre el capital y los intereses ya acumulados.",
    "Al 10 % anual, 100 pasa a 110 el primer año y a 121 el segundo.",
  ],
  [
    "Liquidez",
    "Inversión",
    "Facilidad para convertir un activo en dinero sin demoras o pérdidas importantes.",
    "Un depósito a plazo puede cobrar una penalización si se retira antes de la fecha pactada.",
  ],
  [
    "Margen de beneficio",
    "Planificación",
    "Beneficio dividido entre ingresos, expresado como porcentaje.",
    "Vender por 80 un producto que cuesta 60 deja 20 de beneficio y un margen del 25 %.",
  ],
  [
    "Poder adquisitivo",
    "Economía",
    "Cantidad de bienes y servicios que se pueden comprar con una suma de dinero.",
    "Si el precio de una cesta aumenta y tus ingresos se mantienen, puedes comprar menos cestas.",
  ],
  [
    "Punto de equilibrio",
    "Planificación",
    "Nivel de ventas que cubre los costos bajo las hipótesis del cálculo.",
    "Con costos fijos de 600 y una contribución de 15 por unidad, el equilibrio se alcanza en 40 ventas.",
  ],
  [
    "Rentabilidad real",
    "Inversión",
    "Variación del valor de una inversión después de ajustar por inflación.",
    "Con un rendimiento nominal del 8 % y una inflación del 5 %, el rendimiento real es 1,08 ÷ 1,05 − 1, aproximadamente 2,86 %.",
  ],
  [
    "Tasa efectiva",
    "Crédito",
    "Tasa que incorpora el efecto de capitalizar intereses en un período determinado.",
    "Una tasa efectiva mensual del 1 % equivale a aproximadamente 12,68 % efectivo anual con doce capitalizaciones.",
  ],
] as const;

export const lessons = [
  {
    id: "presupuesto",
    level: "Fundamentos",
    title: "Prepara un presupuesto con gastos irregulares",
    body: "Separa ingresos netos, gastos fijos, gastos variables y reservas. Divide el gasto anual previsto entre doce para conocer el aporte mensual necesario. Si el vencimiento está cerca y todavía falta dinero, divide el saldo pendiente entre los meses que quedan.",
    example:
      "Una renovación de 240 dentro de cuatro meses y una reserva actual de 80 requieren apartar (240 − 80) ÷ 4 = 40 por mes.",
    question:
      "Si quedan 160 por cubrir en cuatro meses, ¿cuánto apartas cada mes?",
    answers: ["20", "40", "60"],
    correct: 1,
  },
  {
    id: "interes",
    level: "Fundamentos",
    title: "Distingue aportes y rendimiento al ahorrar",
    body: "En una simulación, los aportes representan dinero propio. El rendimiento es el cambio adicional estimado. Asegúrate de que la tasa corresponda a la frecuencia del cálculo. Si tienes una tasa efectiva anual, su equivalente mensual es (1 + tasa anual)^(1/12) − 1.",
    example:
      "Sin intereses, 500 de saldo inicial más doce aportes de 50 terminan en 1.100. Cualquier diferencia en otro escenario procede de la tasa y del momento de los aportes.",
    question:
      "¿Cuál es el saldo final con 500 iniciales, doce aportes de 50 y tasa cero?",
    answers: ["600", "1.050", "1.100"],
    correct: 2,
  },
  {
    id: "credito",
    level: "Aplicación",
    title: "Compara créditos por cuota y costo total",
    body: "Para comparar dos préstamos, usa el mismo importe disponible, el mismo período y todos los pagos obligatorios. Una cuota menor puede deberse a un plazo mayor. Si la tasa cambia, calcula un escenario en el que suba antes de decidir si la cuota es manejable.",
    example:
      "24 cuotas de 130 suman 3.120. 36 cuotas de 100 suman 3.600. Verifica también si hay un cargo inicial, seguros o un pago final.",
    question: "¿Cuál alternativa suma menos antes de otros cargos?",
    answers: ["24 cuotas de 130", "36 cuotas de 100", "Ambas por igual"],
    correct: 0,
  },
  {
    id: "inflacion",
    level: "Aplicación",
    title: "Interpreta la inflación acumulada",
    body: "Encadena los factores de cada período para medir el aumento acumulado de precios. Confirma que todas las observaciones pertenezcan al mismo índice y que no mezcles una tasa mensual con una interanual.",
    example:
      "Dos meses con variación del 2 % y el 3 % dan un factor de 1,02 × 1,03 = 1,0506.",
    question: "¿Qué variación acumulan esos dos meses?",
    answers: ["5,06 %", "5 %", "6 %"],
    correct: 0,
  },
  {
    id: "riesgo",
    level: "Aplicación",
    title: "Revisa riesgos y comisiones de un fondo",
    body: "Consulta los documentos oficiales del fondo y compara costos periódicos, exposición a divisas, composición y plazo de rescate. Comprueba cuántas posiciones importantes comparten dos fondos si buscas diversificar. Evalúa el efecto sobre el saldo de una pérdida simulada.",
    example:
      "Una caída del 20 % transforma 1.000 en 800. Para volver de 800 a 1.000 se necesita un aumento de 200 ÷ 800 = 25 %.",
    question: "¿Cuánto debe subir 800 para volver a 1.000?",
    answers: ["20 %", "25 %", "30 %"],
    correct: 1,
  },
] as const;

export const priceSources = [
  ["México", "INPC · INEGI", "https://www.inegi.org.mx/programas/inpc/"],
  ["España", "IPC · INE", "https://www.ine.es/"],
  ["Argentina", "IPC · INDEC", "https://www.indec.gob.ar/"],
  ["Colombia", "IPC · DANE", "https://www.dane.gov.co/"],
  [
    "Chile",
    "IPC · INE",
    "https://www.ine.gob.cl/estadisticas-por-tema/precios-e-inflacion/indice-de-precios-al-consumidor",
  ],
  ["Perú", "Índices de precios · INEI", "https://www.inei.gob.pe/"],
  [
    "Ecuador",
    "IPC · INEC",
    "https://www.ecuadorencifras.gob.ec/indice-de-precios-al-consumidor/",
  ],
  ["Estados Unidos", "CPI · BLS", "https://www.bls.gov/cpi/"],
] as const;
