import { simulateCompoundInterest } from "../lib/compound-interest.ts";
import { projectInflation, projectLoss } from "../lib/planning-tools.ts";
import { calculateSavingsGoal } from "../lib/savings-goal.ts";
import { planSpending } from "../lib/simulators.ts";

export const esCategories = {
  ahorro: "Ahorro e inversión",
  credito: "Crédito y financiación",
  hogar: "Hogar y presupuesto",
  negocios: "Negocios y precios",
  agro: "Agricultura y ganadería",
  conversion: "Conversiones y transporte",
} as const;

type Category = keyof typeof esCategories;
type Unit =
  | "money"
  | "%"
  | "units"
  | "L"
  | "L/día"
  | "L/100 km"
  | "km/L"
  | "kg"
  | "kg/ha"
  | "t/ha"
  | "ac"
  | "m²"
  | "kg/kg";

export type EsInput = {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  currency?: true;
};
type Output = [label: string, unit: Unit];
export type EsTool = {
  slug: string;
  title: string;
  description: string;
  category: Category;
  fields: EsInput[];
  outputs: Output[];
  formula: string;
  example: string;
  calculate: (values: number[]) => number[];
  equivalents: { pt?: string; en?: string };
};

const money = (label: string, value: number, min = 0): EsInput => ({
  label,
  value,
  min,
  max: 1_000_000_000,
  step: 0.01,
  currency: true,
});
const number = (
  label: string,
  value: number,
  min = 0,
  max = 1_000_000,
  step = 0.01,
): EsInput => ({ label, value, min, max, step });
const whole = (label: string, value: number, min = 1, max = 1_000_000) =>
  number(label, value, min, max, 1);
const months = (label: string, value: number) => whole(label, value, 1, 1200);
const pct = (label: string, value: number, min = 0, max = 100) =>
  number(label, value, min, max, 0.01);

function tool(
  slug: string,
  title: string,
  description: string,
  category: Category,
  fields: EsInput[],
  outputs: Output[],
  formula: string,
  example: string,
  calculate: EsTool["calculate"],
  equivalents: EsTool["equivalents"] = {},
): EsTool {
  return {
    slug,
    title,
    description,
    category,
    fields,
    outputs,
    formula,
    example,
    calculate,
    equivalents,
  };
}
function loanPayment(principal: number, rate: number, term: number) {
  const monthlyRate = rate / 1200;
  return monthlyRate === 0
    ? principal / term
    : (principal * monthlyRate) / -Math.expm1(-term * Math.log1p(monthlyRate));
}
function financedAmount(price: number, upfront: number) {
  if (upfront > price)
    throw new RangeError("El pago inicial no puede ser mayor que el precio.");
  return price - upfront;
}

export const esTools: EsTool[] = [
  tool(
    "calculadora-interes-compuesto",
    "Calculadora de interés compuesto",
    "Proyecta el crecimiento de tu capital con aportes mensuales. Distingue lo aportado del rendimiento y cambia el plazo y la tasa.",
    "ahorro",
    [
      money("Capital inicial", 1000),
      money("Aporte mensual", 100),
      pct("Tasa efectiva anual (%)", 6, -99.99),
      months("Plazo (meses)", 12),
    ],
    [
      ["Saldo proyectado", "money"],
      ["Total aportado", "money"],
      ["Rendimiento estimado", "money"],
    ],
    "El rendimiento mensual equivalente es (1 + tasa anual)^(1/12) − 1. Cada mes se aplica al saldo y luego se suma el aporte. Se supone una tasa constante, sin impuestos ni comisiones.",
    "Con 1.000 de capital, aportes de 100 al final de cada mes y tasa cero, tras 12 meses el saldo es 2.200. Aumenta la tasa para ver cuánto del saldo corresponde al rendimiento.",
    ([initial, contribution, ratePercent, term]) => {
      const result = simulateCompoundInterest({
        initial,
        contribution,
        ratePercent,
        months: term,
        ratePeriod: "year",
        timing: "end",
      });
      if (!result)
        throw new RangeError(
          "Reduce el plazo, la tasa o los importes para continuar.",
        );
      return [result.balance, result.contributed, result.interest];
    },
    {
      pt: "/ferramentas/juros-compostos/",
      en: "/en/compound-interest-calculator/",
    },
  ),
  tool(
    "calculadora-interes-simple",
    "Calculadora de interés simple",
    "Calcula el interés simple y el monto final sobre un capital fijo. Compara distintos plazos sin capitalización.",
    "ahorro",
    [
      money("Capital", 1000),
      pct("Tasa anual (%)", 8),
      months("Plazo (meses)", 6),
    ],
    [
      ["Intereses", "money"],
      ["Monto final", "money"],
    ],
    "Interés simple = capital × tasa anual decimal × meses ÷ 12. Los intereses se calculan sobre el capital original y no se reinvierten.",
    "Un capital de 1.000 a una tasa anual del 8 % durante seis meses genera 40 de interés. El monto final es 1.040.",
    ([capital, rate, term]) => [
      (capital * rate * term) / 1200,
      capital * (1 + (rate * term) / 1200),
    ],
  ),
  tool(
    "calculadora-ahorro",
    "Calculadora de ahorro para una meta",
    "Calcula cuánto necesitas ahorrar cada mes, descontando lo que ya tienes. Úsala para una compra o cualquier objetivo con fecha.",
    "ahorro",
    [
      money("Meta de ahorro", 5000, 0.01),
      money("Ahorro actual", 800),
      months("Meses hasta la meta", 12),
    ],
    [
      ["Ahorro mensual necesario", "money"],
      ["Pendiente de ahorrar", "money"],
    ],
    "Se resta el ahorro disponible de la meta y se divide lo pendiente entre los meses. El aporte mensual se redondea hacia arriba al centavo, sin contar rendimientos.",
    "Para reunir 5.000 en 12 meses con 800 ya ahorrados, faltan 4.200. El aporte mensual necesario es 350.",
    ([target, saved, term]) => {
      const goal = calculateSavingsGoal({
        target,
        saved,
        months: term,
        mode: "contribution",
      });
      if (!goal)
        throw new RangeError("Revisa la meta, el ahorro actual y el plazo.");
      return [goal.kind === "contribution" ? goal.monthly : 0, goal.remaining];
    },
    { pt: "/ferramentas/meta-financeira/", en: "/en/savings-calculator/" },
  ),
  tool(
    "calculadora-rentabilidad",
    "Calculadora de rentabilidad de una inversión",
    "Compara el importe invertido con el valor final, los ingresos y los costos para estimar el resultado neto y su porcentaje.",
    "ahorro",
    [
      money("Importe invertido", 1000, 0.01),
      money("Valor al finalizar", 1100),
      money("Ingresos recibidos", 30),
      money("Costos adicionales", 20),
    ],
    [
      ["Resultado neto", "money"],
      ["Rentabilidad del período", "%"],
    ],
    "Resultado neto = valor final + ingresos − importe invertido − costos. Rentabilidad = resultado neto ÷ importe invertido × 100. El resultado corresponde al período completo.",
    "Con una inversión de 1.000, un valor final de 1.100, ingresos de 30 y costos de 20, el resultado neto es 110 y la rentabilidad es del 11 %.",
    ([cost, value, income, fees]) => {
      const net = value + income - cost - fees;
      return [net, (net / cost) * 100];
    },
  ),
  tool(
    "calculadora-inflacion",
    "Calculadora de inflación y poder adquisitivo",
    "Estima cuánto dinero necesitarías para mantener tu poder de compra con una tasa de inflación elegida y sin depender de cotizaciones en vivo.",
    "ahorro",
    [
      money("Importe actual", 1000),
      pct("Inflación anual supuesta (%)", 4, -99, 100),
      whole("Años", 3, 1, 50),
    ],
    [
      ["Importe futuro equivalente", "money"],
      ["Poder de compra futuro del importe actual", "money"],
      ["Inflación acumulada", "%"],
    ],
    "El factor de precios es (1 + inflación anual decimal)^años. Multiplica el importe por este factor para hallar el equivalente futuro, o divide para expresar el poder de compra futuro en dinero de hoy.",
    "Con inflación del 4 % durante un año, necesitarías 1.040 para mantener el poder de compra de 1.000 de hoy.",
    ([amount, rate, years]) => {
      const result = projectInflation(amount, rate, years);
      return [result.needed, result.purchasingPower, result.inflation];
    },
    {
      pt: "/ferramentas/planejamento/inflacao-e-poder-de-compra/",
      en: "/en/inflation-calculator/",
    },
  ),
  tool(
    "calculadora-rentabilidad-real",
    "Calculadora de rentabilidad real",
    "Ajusta la rentabilidad nominal por inflación y compara el valor futuro en dinero de hoy. Usa tasas del mismo período.",
    "ahorro",
    [
      money("Capital", 1000),
      pct("Rentabilidad nominal (%)", 8, -99.99, 1000),
      pct("Inflación (%)", 5, -99, 1000),
    ],
    [
      ["Rentabilidad real", "%"],
      ["Valor nominal final", "money"],
      ["Valor final en dinero de hoy", "money"],
    ],
    "Rentabilidad real = [(1 + tasa nominal decimal) ÷ (1 + inflación decimal) − 1] × 100. Restar las dos tasas solo da una aproximación.",
    "Con 8 % de rentabilidad y 5 % de inflación en el mismo período, la rentabilidad real es aproximadamente 2,86 %.",
    ([capital, nominal, inflation]) => {
      const factor = (1 + nominal / 100) / (1 + inflation / 100);
      return [
        (factor - 1) * 100,
        capital * (1 + nominal / 100),
        capital * factor,
      ];
    },
  ),
  tool(
    "calculadora-prestamos",
    "Simulador de préstamos con cuota fija",
    "Estima la mensualidad, los intereses y el importe total de un préstamo. Ajusta el capital, el plazo y la comisión inicial.",
    "credito",
    [
      money("Importe prestado", 12000, 0.01),
      pct("Tasa nominal anual (%)", 12),
      months("Plazo (meses)", 24),
      money("Comisión pagada al inicio", 0),
    ],
    [
      ["Cuota mensual", "money"],
      ["Intereses del préstamo", "money"],
      ["Total con comisión", "money"],
    ],
    "Cuota fija = capital × tasa mensual ÷ [1 − (1 + tasa mensual)^(-meses)]. La tasa mensual es la nominal anual dividida entre 12. Con interés cero, se divide el capital entre el plazo. La comisión no se financia.",
    "Un préstamo de 12.000 a 24 meses, sin intereses y con una comisión inicial de 100, tiene cuotas de 500 y un desembolso total de 12.100.",
    ([principal, rate, term, fee]) => {
      const payment = loanPayment(principal, rate, term);
      return [payment, payment * term - principal, payment * term + fee];
    },
    { en: "/en/loan-calculator/" },
  ),
  tool(
    "calculadora-hipotecas",
    "Calculadora de hipoteca y pago mensual",
    "Estima la cuota hipotecaria y el gasto mensual de vivienda con pago inicial, plazo, tasa fija y costos recurrentes ingresados por ti.",
    "credito",
    [
      money("Precio de la vivienda", 180000, 0.01),
      money("Pago inicial", 36000),
      pct("Tasa nominal anual (%)", 5),
      whole("Plazo (años)", 25, 1, 50),
      money("Otros gastos mensuales", 120),
    ],
    [
      ["Capital financiado", "money"],
      ["Cuota de capital e intereses", "money"],
      ["Gasto mensual de vivienda", "money"],
      ["Intereses totales", "money"],
    ],
    "El precio menos el pago inicial da el capital financiado. La fórmula de cuota fija utiliza la tasa nominal anual dividida entre 12 y aplica durante el número de meses indicado. Los gastos adicionales no generan intereses.",
    "Al pagar 36.000 de entrada por una vivienda de 180.000, se financian 144.000. Con un plazo de 25 años y tasa cero, la cuota sería de 480 antes de sumar otros gastos.",
    ([price, upfront, rate, years, extra]) => {
      const principal = financedAmount(price, upfront);
      const payment = loanPayment(principal, rate, 12 * years);
      return [
        principal,
        payment,
        payment + extra,
        payment * 12 * years - principal,
      ];
    },
  ),
  tool(
    "calculadora-financiacion-auto",
    "Calculadora de financiación de un auto",
    "Estima la mensualidad de un auto a partir del precio, el enganche y la tasa fija. Separa los intereses del costo total de la compra.",
    "credito",
    [
      money("Precio del vehículo", 18000, 0.01),
      money("Pago inicial o enganche", 3000),
      pct("Tasa nominal anual (%)", 10),
      months("Plazo (meses)", 48),
    ],
    [
      ["Capital financiado", "money"],
      ["Cuota mensual", "money"],
      ["Intereses totales", "money"],
      ["Costo con pago inicial", "money"],
    ],
    "El préstamo se calcula sobre precio menos enganche. La tasa mensual es la nominal anual dividida entre 12. Al total de cuotas se añade el pago inicial. Excluye seguros, impuestos y comisiones.",
    "Con precio de 18.000, pago inicial de 3.000 y 48 meses a tasa cero, quedan 15.000 por financiar y la cuota es de 312,50.",
    ([price, upfront, rate, term]) => {
      const principal = financedAmount(price, upfront);
      const payment = loanPayment(principal, rate, term);
      return [
        principal,
        payment,
        payment * term - principal,
        payment * term + upfront,
      ];
    },
    {
      pt: "/ferramentas/calculo/financiamento-veiculos/",
      en: "/en/auto-loan-calculator/",
    },
  ),
  tool(
    "calculadora-contado-o-cuotas",
    "Calculadora de pago al contado o en cuotas",
    "Compara el precio al contado con una oferta de pagos iguales. Calcula la diferencia total y porcentual.",
    "credito",
    [
      money("Precio al contado", 950, 0.01),
      money("Importe de cada cuota", 100),
      months("Número de cuotas", 10),
    ],
    [
      ["Total en cuotas", "money"],
      ["Diferencia frente al contado", "money"],
      ["Diferencia porcentual", "%"],
    ],
    "Total en cuotas = importe de la cuota × cantidad. La diferencia se compara con el precio al contado. La comparación no ajusta por inflación ni por el uso alternativo del dinero.",
    "Diez pagos de 100 suman 1.000. Si el precio al contado es 950, la diferencia es 50, aproximadamente 5,26 % del precio al contado.",
    ([cash, payment, count]) => [
      payment * count,
      payment * count - cash,
      ((payment * count - cash) / cash) * 100,
    ],
    {
      pt: "/ferramentas/parcela-ou-a-vista/",
      en: "/en/installments-vs-upfront-calculator/",
    },
  ),
  tool(
    "calculadora-presupuesto-personal",
    "Calculadora de presupuesto personal mensual",
    "Suma gastos fijos y variables, compáralos con tus ingresos netos y comprueba si un aporte de ahorro cabe en el presupuesto.",
    "hogar",
    [
      money("Ingresos netos mensuales", 2000),
      money("Gastos fijos", 850),
      money("Gastos variables", 600),
      money("Meta de ahorro mensual", 300),
    ],
    [
      ["Gastos del mes", "money"],
      ["Saldo antes de ahorrar", "money"],
      ["Saldo después de ahorrar", "money"],
    ],
    "Saldo = ingresos netos − gastos fijos − gastos variables. El saldo después del ahorro descuenta el aporte previsto. Si queda negativo, el plan supera tus ingresos.",
    "Ingresos de 2.000 y gastos de 1.450 dejan 550 disponibles. Si reservas 300, quedan 250 para otros usos.",
    ([income, fixed, variable, savings]) => [
      fixed + variable,
      income - fixed - variable,
      income - fixed - variable - savings,
    ],
    {
      pt: "/ferramentas/orcamento-mensal/",
      en: "/en/monthly-budget-calculator/",
    },
  ),
  tool(
    "calculadora-gastos-mensuales",
    "Calculadora de gastos mensuales y anuales",
    "Convierte pagos semanales, trimestrales y anuales en un promedio mensual para comparar gastos que se pagan con distinta frecuencia.",
    "hogar",
    [
      money("Total semanal", 60),
      money("Total mensual", 700),
      money("Total trimestral", 180),
      money("Total anual", 240),
    ],
    [
      ["Gasto mensual promedio", "money"],
      ["Gasto anual estimado", "money"],
    ],
    "Gasto anual = gasto semanal × 52 + gasto mensual × 12 + gasto trimestral × 4 + gasto anual. Divide por 12 para obtener un promedio. El mes del pago puede tener un desembolso mayor.",
    "Un pago semanal de 60 equivale a unos 260 al mes. Una factura trimestral de 180 aporta otros 60 al promedio mensual.",
    ([weekly, monthly, quarterly, annual]) => {
      const total = weekly * 52 + monthly * 12 + quarterly * 4 + annual;
      return [total / 12, total];
    },
  ),
  tool(
    "calculadora-fondo-emergencia",
    "Calculadora de fondo de emergencia",
    "Estima una reserva según tus gastos esenciales y los meses que quieras cubrir. Calcula cuánto falta y el aporte mensual necesario.",
    "hogar",
    [
      money("Gastos esenciales mensuales", 900, 0.01),
      whole("Meses de cobertura", 6, 1, 60),
      money("Reserva actual", 1200),
      months("Plazo para ahorrar (meses)", 12),
    ],
    [
      ["Fondo objetivo", "money"],
      ["Falta por ahorrar", "money"],
      ["Aporte mensual necesario", "money"],
    ],
    "La meta es gasto mensual esencial × meses de cobertura. Se descuenta el ahorro actual sin bajar de cero. El aporte se divide entre el plazo y se redondea hacia arriba a centavos.",
    "Con 900 mensuales en gastos esenciales y seis meses de cobertura, la meta es 5.400. Si ya tienes 1.200, faltan 4.200.",
    ([expenses, coverage, saved, term]) => {
      const target = expenses * coverage;
      const pending = Math.max(0, target - saved);
      return [
        target,
        pending,
        Math.ceil(Math.round(pending * 100) / term) / 100,
      ];
    },
    {
      pt: "/ferramentas/reserva-de-emergencia/",
      en: "/en/emergency-fund-calculator/",
    },
  ),
  tool(
    "calculadora-recorte-gastos",
    "Calculadora de ahorro al reducir gastos",
    "Comprueba cuánto mejora tu saldo mensual y cuánto acumulas en un año al reducir un gasto que se repite.",
    "hogar",
    [
      money("Ingresos mensuales", 1800),
      money("Gastos actuales", 1500),
      money("Reducción mensual prevista", 75),
    ],
    [
      ["Saldo actual", "money"],
      ["Saldo con el recorte", "money"],
      ["Ahorro anual previsto", "money"],
    ],
    "El recorte se resta del gasto mensual y se multiplica por 12 para calcular el ahorro si se mantiene todo el año.",
    "Si ganas 1.800 y gastas 1.500, quedan 300. Reducir 75 de gasto al mes eleva el saldo a 375 y supone 900 en un año.",
    ([income, expenses, cut]) => {
      if (cut > expenses)
        throw new RangeError("El recorte no puede superar el gasto actual.");
      const result = planSpending(income, expenses, cut);
      return [result.before, result.after, result.yearly];
    },
    { pt: "/ferramentas/corte-de-gastos/", en: "/en/spending-cut-calculator/" },
  ),
  tool(
    "calculadora-costo-construccion",
    "Calculadora de costo de construcción por m²",
    "Estima el presupuesto de una obra con superficie, costo por metro cuadrado, partidas adicionales y un margen para imprevistos.",
    "hogar",
    [
      number("Superficie (m²)", 80, 0.01),
      money("Costo base por m²", 450),
      money("Costos adicionales", 2000),
      pct("Margen para imprevistos (%)", 10),
    ],
    [
      ["Costo base", "money"],
      ["Reserva para imprevistos", "money"],
      ["Presupuesto total", "money"],
      ["Costo total por m²", "money"],
    ],
    "Costo base = superficie × costo por m². A la suma de la base y los costos adicionales se le aplica el margen de imprevistos. Evita contar una partida dos veces.",
    "80 m² a 450 por m² cuestan 36.000. Si agregas 2.000 y reservas 10 % sobre ese subtotal, el presupuesto es 41.800.",
    ([area, rate, extra, contingency]) => {
      const base = area * rate;
      const reserve = ((base + extra) * contingency) / 100;
      const total = base + extra + reserve;
      return [base, reserve, total, total / area];
    },
    {
      pt: "/ferramentas/calculo/custo-construcao/",
      en: "/en/construction-cost-calculator/",
    },
  ),
  tool(
    "calculadora-pisos-metro-cuadrado",
    "Calculadora de pisos por metro cuadrado",
    "Calcula los metros cuadrados, las piezas teóricas y las cajas de baldosas para un espacio rectangular con margen para cortes y roturas.",
    "hogar",
    [
      number("Largo del espacio (m)", 5, 0.01),
      number("Ancho del espacio (m)", 4, 0.01),
      number("Largo de la pieza (cm)", 60, 0.01),
      number("Ancho de la pieza (cm)", 60, 0.01),
      whole("Piezas por caja", 4),
      pct("Margen extra (%)", 10),
    ],
    [
      ["Superficie del espacio", "m²"],
      ["Superficie con margen", "m²"],
      ["Piezas estimadas", "units"],
      ["Cajas enteras estimadas", "units"],
    ],
    "Área de pieza = largo × ancho en cm ÷ 10.000. Divide el área con margen por el área de una pieza y redondea hacia arriba. La estimación por superficie no sustituye el replanteo de cortes, juntas o patrones.",
    "Para 20 m² con 10 % adicional y piezas de 60 × 60 cm, hacen falta aproximadamente 62 piezas. Con cuatro por caja, la compra estimada es de 16 cajas.",
    ([length, width, tileLength, tileWidth, box, waste]) => {
      const area = length * width;
      const withWaste = area * (1 + waste / 100);
      const pieces = roundUpCount(
        withWaste / ((tileLength * tileWidth) / 10000),
      );
      return [area, withWaste, pieces, Math.ceil(pieces / box)];
    },
  ),
  tool(
    "calculadora-descuentos",
    "Calculadora de descuentos y precio final",
    "Calcula cuánto se rebaja un precio y cuánto pagarías al aplicar el porcentaje de descuento de una oferta.",
    "negocios",
    [money("Precio original", 120), pct("Descuento (%)", 25)],
    [
      ["Importe del descuento", "money"],
      ["Precio final", "money"],
    ],
    "Descuento = precio original × porcentaje ÷ 100. Resta ese importe al precio original. Comprueba sobre qué precio de referencia aplica la oferta.",
    "Con precio de 120 y descuento del 25 %, la rebaja es 30 y el precio final es 90.",
    ([price, rate]) => [(price * rate) / 100, price * (1 - rate / 100)],
    {
      pt: "/ferramentas/calculo/descontos-porcentagens/",
      en: "/en/percentage-discount-calculator/",
    },
  ),
  tool(
    "calculadora-porcentajes",
    "Calculadora de porcentajes",
    "Calcula qué parte de una cantidad representa un porcentaje y cuánto queda al aumentarla o reducirla por ese porcentaje.",
    "negocios",
    [
      number("Cantidad base", 240, -1_000_000),
      pct("Porcentaje (%)", 15, 0, 10000),
    ],
    [
      ["Parte de la cantidad", "units"],
      ["Cantidad con aumento", "units"],
      ["Cantidad con reducción", "units"],
    ],
    "Parte = cantidad × porcentaje ÷ 100. Para un aumento se suma la parte. Para una reducción se resta. Una reducción superior al 100 % deja un valor con signo opuesto.",
    "El 15 % de 240 es 36. Aumentar 240 un 15 % da 276 y reducirlo el mismo porcentaje da 204.",
    ([amount, rate]) => [
      (amount * rate) / 100,
      amount * (1 + rate / 100),
      amount * (1 - rate / 100),
    ],
  ),
  tool(
    "calculadora-margen-beneficio",
    "Calculadora de margen de beneficio",
    "Calcula el beneficio por unidad y distingue el margen sobre ventas del recargo calculado sobre el costo.",
    "negocios",
    [
      money("Precio de venta por unidad", 25, 0.01),
      money("Costo total por unidad", 15, 0.01),
    ],
    [
      ["Beneficio por unidad", "money"],
      ["Margen sobre el precio de venta", "%"],
      ["Recargo sobre el costo", "%"],
    ],
    "Beneficio = precio − costo. Margen = beneficio ÷ precio. Recargo = beneficio ÷ costo. Multiplica ambos cocientes por 100 para expresarlos en porcentaje.",
    "Si vendes por 25 un producto que cuesta 15, obtienes 10 por unidad. El margen es 40 % y el recargo es aproximadamente 66,67 %.",
    ([price, cost]) => [
      price - cost,
      ((price - cost) / price) * 100,
      ((price - cost) / cost) * 100,
    ],
    {
      pt: "/ferramentas/calculo/margem-lucro/",
      en: "/en/profit-margin-calculator/",
    },
  ),
  tool(
    "calculadora-punto-equilibrio",
    "Calculadora de punto de equilibrio",
    "Calcula cuántas unidades completas debes vender para cubrir costos fijos con un precio y costo variable por unidad.",
    "negocios",
    [
      money("Costos fijos del período", 1200),
      money("Precio por unidad", 20, 0.01),
      money("Costo variable por unidad", 12),
    ],
    [
      ["Contribución por unidad", "money"],
      ["Unidades mínimas a vender", "units"],
      ["Ventas mínimas en dinero", "money"],
    ],
    "Contribución por unidad = precio − costo variable. Divide costos fijos entre la contribución y redondea hacia arriba. Si la contribución no es positiva, aumentar ventas no cubre los costos fijos.",
    "Con costos fijos de 1.200 y una contribución de 8 por unidad, necesitas vender 150 unidades para cubrir los costos.",
    ([fixed, price, variable]) => {
      if (price <= variable)
        throw new RangeError(
          "El precio de venta debe superar al costo variable.",
        );
      const quantity = Math.ceil(
        Math.round(fixed * 100) / Math.round((price - variable) * 100),
      );
      return [price - variable, quantity, quantity * price];
    },
  ),
  tool(
    "calculadora-precio-venta",
    "Calculadora de precio de venta con margen",
    "Calcula un precio de venta desde el costo unitario, una comisión porcentual sobre ventas y el margen objetivo.",
    "negocios",
    [
      money("Costo por unidad", 20, 0.01),
      pct("Comisión sobre la venta (%)", 5),
      pct("Margen objetivo sobre la venta (%)", 20),
    ],
    [
      ["Precio mínimo redondeado al centavo", "money"],
      ["Comisión estimada por unidad", "money"],
      ["Beneficio neto por unidad", "money"],
    ],
    "Precio base = costo ÷ (1 − comisión decimal − margen decimal). Se redondea hacia arriba al centavo. La suma de margen y comisión debe ser menor al 100 %.",
    "Para un costo de 20, comisión del 5 % y margen del 20 %, el precio base es 26,666… y el mínimo redondeado es 26,67.",
    ([cost, fee, margin]) => {
      const fraction = 10000 - Math.round(fee * 100) - Math.round(margin * 100);
      if (fraction <= 0)
        throw new RangeError(
          "La suma de margen y comisión debe ser menor al 100 %.",
        );
      const price =
        Math.ceil((Math.round(cost * 100) * 10000) / fraction) / 100;
      return [price, (price * fee) / 100, price * (1 - fee / 100) - cost];
    },
    {
      pt: "/ferramentas/calculo/preco-venda/",
      en: "/en/selling-price-calculator/",
    },
  ),
  tool(
    "calculadora-costo-produccion-unitario",
    "Calculadora de costo unitario de producción",
    "Estima cuánto cuesta cada unidad aprovechable de un lote después de contar materiales, mano de obra y gastos indirectos.",
    "negocios",
    [
      money("Materiales del lote", 250),
      money("Mano de obra", 120),
      money("Gastos indirectos asignados", 80),
      whole("Unidades buenas", 90),
    ],
    [
      ["Costo total del lote", "money"],
      ["Costo por unidad aprovechable", "money"],
    ],
    "Suma los costos asignados al lote y divide por las unidades en condiciones de venta. Los descartes quedan reflejados si usas el costo de todo el lote y solo la cantidad buena.",
    "Un lote con costos totales de 450 y 90 unidades aprovechables cuesta 5 por unidad.",
    ([materials, labor, overhead, quantity]) => [
      materials + labor + overhead,
      (materials + labor + overhead) / quantity,
    ],
    {
      pt: "/ferramentas/calculo/custo-producao-unitario/",
      en: "/en/unit-production-cost-calculator/",
    },
  ),
  tool(
    "calculadora-consumo-combustible",
    "Calculadora de consumo de combustible",
    "Calcula el rendimiento en km/L y L/100 km a partir de la distancia y los litros. Estima también el gasto de combustible por kilómetro.",
    "conversion",
    [
      number("Distancia (km)", 500, 0.01),
      number("Combustible utilizado (L)", 40, 0.01),
      money("Precio por litro", 1.5),
    ],
    [
      ["Rendimiento", "km/L"],
      ["Consumo", "L/100 km"],
      ["Costo por kilómetro", "money"],
    ],
    "Rendimiento = distancia ÷ litros. Consumo = litros ÷ distancia × 100. Costo por kilómetro = litros × precio ÷ distancia. Usa mediciones del mismo recorrido o de tanque lleno a tanque lleno.",
    "500 km con 40 L equivalen a 12,5 km/L o 8 L/100 km. A 1,50 por litro, el gasto es 0,12 por km.",
    ([distance, liters, price]) => [
      distance / liters,
      (liters / distance) * 100,
      (liters * price) / distance,
    ],
    {
      pt: "/ferramentas/calculo/consumo-combustivel/",
      en: "/en/fuel-cost-calculator/",
    },
  ),
  tool(
    "calculadora-costo-viaje",
    "Calculadora de costo de viaje en auto",
    "Presupuesta combustible, peajes y otros gastos de carretera, y calcula cuánto le corresponde pagar a cada persona.",
    "conversion",
    [
      number("Distancia total de ida y vuelta (km)", 600),
      number("Consumo medio (L/100 km)", 7.5, 0.01),
      money("Precio por litro", 1.5),
      money("Peajes y otros gastos", 25),
      whole("Personas que comparten el gasto", 3),
    ],
    [
      ["Litros estimados", "L"],
      ["Costo de combustible", "money"],
      ["Costo total del viaje", "money"],
      ["Costo por persona", "money"],
    ],
    "Litros = km totales × consumo medio ÷ 100. Multiplica por el precio por litro y añade los otros gastos. Divide el total entre las personas para repartirlo por igual.",
    "En 600 km a 7,5 L/100 km se estiman 45 L. A 1,50 por litro y con 25 en gastos extra, el total es 92,50.",
    ([distance, consumption, price, extra, travelers]) => {
      const liters = (distance * consumption) / 100;
      const total = liters * price + extra;
      return [liters, liters * price, total, total / travelers];
    },
    {
      pt: "/ferramentas/calculo/custo-viagem/",
      en: "/en/trip-cost-calculator/",
    },
  ),
  tool(
    "conversor-hectareas-acres",
    "Conversor de hectáreas a acres y metros cuadrados",
    "Convierte hectáreas a acres internacionales y metros cuadrados para comparar superficies de parcelas y fincas.",
    "conversion",
    [number("Superficie (hectáreas)", 10)],
    [
      ["Superficie en acres", "ac"],
      ["Superficie en metros cuadrados", "m²"],
    ],
    "Una hectárea equivale a 10.000 m². Un acre internacional equivale a 4.046,8564224 m². El resultado en acres se obtiene pasando primero a metros cuadrados.",
    "Una parcela de 10 hectáreas tiene 100.000 m², aproximadamente 24,71 acres internacionales.",
    ([area]) => [(area * 10000) / 4046.8564224, area * 10000],
  ),
  tool(
    "calculadora-produccion-leche",
    "Calculadora de producción de leche",
    "Estima litros diarios, ingresos, costo por litro y resultado de la producción lechera con vacas en ordeño, período y precio de venta.",
    "agro",
    [
      whole("Vacas en ordeño", 25),
      number("Litros diarios vendibles por vaca", 18, 0.01),
      whole("Días del período", 30, 1, 36500),
      money("Precio de venta por litro", 0.5),
      money("Costos totales del período", 4800),
    ],
    [
      ["Producción diaria", "L/día"],
      ["Litros del período", "L"],
      ["Ingresos estimados", "money"],
      ["Costo por litro", "money"],
      ["Resultado del período", "money"],
    ],
    "Litros diarios = vacas en ordeño × litros vendibles por vaca. Multiplica por días y por precio para estimar ingresos. Divide costos por litros para el costo unitario. Incluye los costos que quieras comparar.",
    "25 vacas con 18 litros vendibles por día producen 450 L diarios y 13.500 L en 30 días. Con costos de 4.800, el costo por litro es aproximadamente 0,36.",
    ([cows, perCow, days, price, cost]) => {
      const daily = cows * perCow;
      const liters = daily * days;
      return [
        daily,
        liters,
        liters * price,
        cost / liters,
        liters * price - cost,
      ];
    },
    {
      pt: "/ferramentas/calculo/producao-leiteira/",
      en: "/en/dairy-production-calculator/",
    },
  ),
  tool(
    "calculadora-rentabilidad-ganadera",
    "Calculadora de rentabilidad ganadera",
    "Compara el precio de compra, la venta y los costos por cabeza para estimar el resultado de un lote bovino y su precio de equilibrio.",
    "agro",
    [
      whole("Cabezas del lote", 30),
      money("Compra por cabeza", 600),
      money("Venta por cabeza", 1050),
      money("Costos operativos por cabeza", 260),
    ],
    [
      ["Resultado por cabeza", "money"],
      ["Resultado del lote", "money"],
      ["Precio de equilibrio por cabeza", "money"],
      ["Resultado con venta 5 % menor y costo operativo 10 % mayor", "money"],
    ],
    "Resultado por cabeza = venta − compra − costos operativos. El precio de equilibrio cubre compra y costos. En el escenario de presión se ajustan la venta y los costos operativos.",
    "Un bovino comprado por 600 y vendido por 1.050 deja 190 tras 260 de costos operativos. En un lote de 30, el resultado sería 5.700 antes de otros costos.",
    ([heads, buy, sell, cost]) => [
      sell - buy - cost,
      heads * (sell - buy - cost),
      buy + cost,
      heads * (sell * 0.95 - buy - cost * 1.1),
    ],
    {
      pt: "/ferramentas/calculo/lucro-bovinos/",
      en: "/en/cattle-profit-calculator/",
    },
  ),
  tool(
    "calculadora-costo-alimentacion-ganado",
    "Calculadora de costo de alimentación del ganado",
    "Determina cuánto alimento requiere un lote, cuántos sacos comprar y cuánto cuesta la ración por cabeza y día.",
    "agro",
    [
      whole("Animales", 30),
      number("Consumo diario por animal (kg)", 5, 0.01),
      whole("Días de alimentación", 60, 1, 36500),
      number("Peso del saco (kg)", 40, 0.01),
      money("Precio por saco", 24),
    ],
    [
      ["Alimento necesario", "kg"],
      ["Sacos enteros a comprar", "units"],
      ["Costo del alimento consumido", "money"],
      ["Costo de los sacos enteros", "money"],
      ["Costo consumido por animal al día", "money"],
    ],
    "Consumo = animales × kg diarios por animal × días. Divide por el peso del saco y redondea hacia arriba para estimar compras. El costo del alimento consumido es proporcional y no incluye el sobrante del último saco.",
    "30 animales a 5 kg diarios durante 60 días necesitan 9.000 kg. En sacos de 40 kg son 225 sacos. A 24 por saco, el costo es 5.400.",
    ([animals, intake, days, bagWeight, bagPrice]) => {
      const consumption = animals * intake * days;
      const bags = roundUpCount(consumption / bagWeight);
      const kgPrice = bagPrice / bagWeight;
      return [
        consumption,
        bags,
        consumption * kgPrice,
        bags * bagPrice,
        intake * kgPrice,
      ];
    },
    {
      pt: "/ferramentas/custo-de-racao/",
      en: "/en/feed-cost-and-conversion-calculator/",
    },
  ),
  tool(
    "calculadora-rendimiento-agricola",
    "Calculadora de rendimiento agrícola por hectárea",
    "Calcula rendimiento en kg/ha y t/ha a partir de la cosecha neta y la superficie realmente cosechada.",
    "agro",
    [
      number("Superficie cosechada (ha)", 12, 0.01),
      number("Peso cosechado (kg)", 48000),
      pct("Descuento por descarte o impurezas (%)", 2),
    ],
    [
      ["Cosecha aprovechable", "kg"],
      ["Kilogramos por hectárea", "kg/ha"],
      ["Toneladas por hectárea", "t/ha"],
    ],
    "Peso aprovechable = peso cosechado × (1 − descuento decimal). Divide por la superficie cosechada. Si el peso ya está ajustado, deja el descuento en cero. Esta fórmula no corrige humedad.",
    "Si cosechas 48.000 kg en 12 ha y descartas 2 %, quedan 47.040 kg aprovechables. El rendimiento es 3.920 kg/ha o 3,92 t/ha.",
    ([area, weight, waste]) => {
      const net = weight * (1 - waste / 100);
      return [net, net / area, net / area / 1000];
    },
    {
      pt: "/ferramentas/calculo/produtividade-graos/",
      en: "/en/grain-yield-calculator/",
    },
  ),
  tool(
    "calculadora-costos-hectarea",
    "Calculadora de costos de siembra por hectárea",
    "Presupuesta el costo de siembra de un lote con semilla, insumos, labores y un costo fijo para todo el terreno.",
    "agro",
    [
      number("Superficie sembrada (ha)", 25, 0.01),
      money("Semilla por hectárea", 90),
      money("Insumos por hectárea", 125),
      money("Labores por hectárea", 110),
      money("Costos fijos del lote", 750),
    ],
    [
      ["Costos variables por hectárea", "money"],
      ["Costo total del lote", "money"],
      ["Costo total por hectárea", "money"],
    ],
    "Se suman los costos variables por hectárea, se multiplican por la superficie y se añaden los costos fijos del lote. Divide el total entre la superficie para comparar campos.",
    "En 25 hectáreas con costos variables de 325 por ha y 750 de costo fijo, el total es 8.875, equivalente a 355 por hectárea.",
    ([area, seed, inputs, labor, fixed]) => {
      const variable = seed + inputs + labor;
      return [variable, area * variable + fixed, variable + fixed / area];
    },
    {
      pt: "/ferramentas/calculo/plantio-hectare/",
      en: "/en/planting-cost-per-hectare-calculator/",
    },
  ),
  tool(
    "calculadora-fertilizantes",
    "Calculadora de fertilizante por hectárea",
    "Convierte una dosis de nutriente ya definida y la concentración de la etiqueta en cantidad de producto, sacos y costo para el lote.",
    "agro",
    [
      number("Superficie (ha)", 10, 0.01),
      number("Dosis de nutriente indicada (kg/ha)", 40),
      pct("Concentración del nutriente en el producto (%)", 20, 0.01),
      number("Peso del saco (kg)", 25, 0.01),
      money("Precio por saco", 18),
    ],
    [
      ["Producto por hectárea", "kg/ha"],
      ["Producto total para el lote", "kg"],
      ["Sacos enteros a comprar", "units"],
      ["Costo de la compra", "money"],
    ],
    "Producto por hectárea = dosis de nutriente ÷ concentración decimal. Usa dosis y concentración sobre la misma base, por ejemplo N con N. Esta herramienta convierte cantidades. La dosis debe definirse por separado.",
    "Para una dosis ya establecida de 40 kg de nutriente/ha y un producto con 20 % del mismo nutriente, el cálculo da 200 kg de producto por ha.",
    ([area, dose, concentration, bagWeight, price]) => {
      const perHectare = (dose * 100) / concentration;
      const total = area * perHectare;
      const bags = roundUpCount(total / bagWeight);
      return [perHectare, total, bags, bags * price];
    },
  ),
  tool(
    "calculadora-conversion-alimenticia",
    "Calculadora de conversión alimenticia",
    "Calcula cuántos kilos de alimento consume el lote por cada kilo de peso ganado y cuánto cuesta esa ganancia.",
    "agro",
    [
      number("Alimento consumido por el lote (kg)", 1800),
      number("Ganancia total de peso del lote (kg)", 300, 0.01),
      money("Costo de alimento por kg", 0.4),
    ],
    [
      ["Conversión alimenticia", "kg/kg"],
      ["Costo de alimentación", "money"],
      ["Costo de alimento por kg ganado", "money"],
    ],
    "Conversión = kg de alimento consumido ÷ kg de peso ganado. Registra consumo y ganancia para los mismos animales y fechas. Usa la misma base de peso del alimento al comparar lotes.",
    "Un lote que consume 1.800 kg y gana 300 kg presenta una conversión de 6 kg/kg. A 0,40 por kg de alimento, cuesta 2,40 en alimento por kg ganado.",
    ([feed, gain, price]) => [feed / gain, feed * price, (feed / gain) * price],
  ),
  tool(
    "calculadora-materia-seca",
    "Calculadora de materia seca del forraje",
    "Convierte kilogramos de alimento fresco a materia seca y calcula cuánta cantidad fresca corresponde a una meta ya definida.",
    "agro",
    [
      number("Peso fresco del forraje (kg)", 100),
      pct("Humedad (%)", 65, 0, 99.99),
      number("Meta de materia seca (kg)", 20),
    ],
    [
      ["Materia seca en el alimento", "%"],
      ["Materia seca disponible", "kg"],
      ["Peso fresco necesario para la meta", "kg"],
    ],
    "El porcentaje de materia seca es 100 menos la humedad. Multiplica el peso fresco por esa fracción. Para hallar el peso fresco requerido, divide la meta por la fracción.",
    "100 kg de forraje al 65 % de humedad contienen 35 kg de materia seca. Una meta de 20 kg de materia seca requiere unos 57,14 kg frescos.",
    ([fresh, humidity, target]) => [
      100 - humidity,
      fresh * (1 - humidity / 100),
      target / (1 - humidity / 100),
    ],
  ),
  tool(
    "calculadora-rentabilidad-hectarea",
    "Calculadora de rentabilidad por hectárea",
    "Estima ingresos y utilidad por hectárea con rendimiento, precio de venta y costos. Compara el precio esperado con el precio de equilibrio.",
    "agro",
    [
      number("Producción vendible (kg/ha)", 5000, 0.01),
      money("Precio por kg", 0.3),
      money("Costo total por hectárea", 1000),
      number("Superficie (ha)", 15, 0.01),
    ],
    [
      ["Ingresos por hectárea", "money"],
      ["Utilidad por hectárea", "money"],
      ["Utilidad de toda la superficie", "money"],
      ["Precio de equilibrio por kg", "money"],
    ],
    "Ingresos por hectárea = rendimiento vendible × precio. La utilidad resta todos los costos que incluyas. Precio de equilibrio = costo por hectárea ÷ kg vendibles por hectárea.",
    "Con 5.000 kg/ha a 0,30 por kg y costos de 1.000 por ha, quedan 500 por ha. El precio de equilibrio es 0,20 por kg.",
    ([yieldPerArea, price, cost, area]) => {
      const revenue = yieldPerArea * price;
      return [
        revenue,
        revenue - cost,
        (revenue - cost) * area,
        cost / yieldPerArea,
      ];
    },
    {
      pt: "/ferramentas/calculo/lucro-hectare/",
      en: "/en/profit-per-hectare-calculator/",
    },
  ),
  tool(
    "calculadora-perdidas-ganado",
    "Calculadora de pérdidas en un lote ganadero",
    "Estima cómo una pérdida de animales cambia los ingresos y el resultado de un lote cuando los costos comprometidos se mantienen.",
    "agro",
    [
      whole("Animales iniciales", 100),
      pct("Pérdida estimada (%)", 4),
      money("Costos totales comprometidos", 40000),
      money("Precio de venta por animal", 500),
    ],
    [
      ["Animales restantes", "units"],
      ["Resultado sin pérdidas", "money"],
      ["Resultado con pérdidas", "money"],
      ["Ingreso que se deja de percibir", "money"],
    ],
    "Se redondea el número de animales perdidos al entero más próximo. Incluye los costos comprometidos que no cambian. Si algunos gastos dependen de la supervivencia, compáralos en escenarios separados.",
    "En 100 animales, una pérdida de 4 % reduce las ventas a 96 cabezas. A 500 por cabeza, se dejan de percibir 2.000.",
    ([count, loss, cost, price]) => {
      const result = projectLoss(count, loss, cost, price);
      return [
        result.remaining,
        result.before,
        result.after,
        result.revenueLoss,
      ];
    },
    {
      pt: "/ferramentas/planejamento/perdas-na-criacao/",
      en: "/en/livestock-loss-calculator/",
    },
  ),
  tool(
    "calculadora-semillas-hectarea",
    "Calculadora de semillas por hectárea",
    "Estima semillas y kilogramos por hectárea a partir de una población objetivo, la emergencia esperada y el peso de mil semillas.",
    "agro",
    [
      whole("Plantas objetivo por hectárea", 60000),
      pct("Emergencia esperada (%)", 85, 0.01),
      number("Peso de mil semillas (g)", 280, 0.01),
      number("Superficie de siembra (ha)", 10, 0.01),
    ],
    [
      ["Semillas por hectárea", "units"],
      ["Semilla por hectárea", "kg/ha"],
      ["Semilla para el lote", "kg"],
    ],
    "Divide las plantas objetivo por la emergencia decimal y redondea las semillas hacia arriba. Multiplica por el peso de mil semillas en gramos y divide por 1.000.000 para obtener kg/ha.",
    "Para 60.000 plantas/ha con 85 % de emergencia, hacen falta 70.589 semillas/ha. Si mil semillas pesan 280 g, son aproximadamente 19,76 kg/ha.",
    ([plants, emergence, weight, area]) => {
      const seeds = roundUpCount((plants * 100) / emergence);
      return [
        seeds,
        (seeds * weight) / 1000000,
        (seeds * weight * area) / 1000000,
      ];
    },
  ),
];

function roundUpCount(quantity: number) {
  const nearest = Math.round(quantity);
  return Math.abs(quantity - nearest) <= Number.EPSILON * Math.abs(quantity) * 4
    ? nearest
    : Math.ceil(quantity);
}

export function calculateEs(slug: string, values: number[]) {
  const calculator = esTools.find((item) => item.slug === slug);
  if (!calculator || calculator.fields.length !== values.length) {
    throw new RangeError("Calculadora no disponible.");
  }
  if (
    calculator.fields.some(({ min, max, step }, index) => {
      const value = values[index];
      return (
        !Number.isFinite(value) ||
        value < min ||
        value > max ||
        Math.abs(value - Math.round(value / step) * step) >
          Number.EPSILON * Math.max(1, Math.abs(value)) * 4
      );
    })
  ) {
    throw new RangeError("Revisa los valores y los límites de los campos.");
  }
  const results = calculator.calculate(values);
  if (
    results.length !== calculator.outputs.length ||
    results.some((value) => !Number.isFinite(value) || Math.abs(value) > 1e15)
  ) {
    throw new RangeError(
      "El resultado está fuera del rango admitido. Revisa los valores y las unidades.",
    );
  }
  return results;
}
