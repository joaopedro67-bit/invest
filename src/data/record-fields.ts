type Field = [key: string, label: string, type?: "date" | "number" | "text"];
const number = (key: string, label: string): Field => [key, label, "number"];
const date = (key: string, label: string): Field => [key, label, "date"];
const text = (key: string, label: string): Field => [key, label, "text"];
export const recordFields: Record<string, Field[]> = {
  Série: [
    text("exercise", "Exercício"),
    text("muscle", "Grupo muscular"),
    number("sets", "Séries"),
    number("reps", "Repetições por série"),
    number("kg", "Carga por série (kg)"),
    text("effort", "Esforço percebido"),
    text("discomfort", "Desconforto observado"),
  ],
  Ficha: [text("plan", "Exercícios e séries planejadas")],
  "Treino planejado": [text("plan", "Ficha ou atividade planejada")],
  "Atividade aeróbica": [
    number("minutes", "Duração (min)"),
    number("distance", "Distância (km)"),
    text("effort", "Esforço percebido"),
  ],
  Sono: [
    number("hours", "Horas dormidas"),
    text("notes", "Como se sentiu ao acordar"),
  ],
  Hidratação: [number("ml", "Quantidade registrada (mL)")],
  "Diário alimentar": [text("notes", "Refeição e observações")],
  Descanso: [text("notes", "Observações")],
  "Estoque doméstico": [
    number("quantity", "Quantidade"),
    text("unit", "Unidade"),
    date("due", "Validade"),
  ],
  "Lista de compras": [
    number("quantity", "Quantidade"),
    text("unit", "Unidade"),
  ],
  "Preço de mercado": [
    text("store", "Estabelecimento"),
    number("quantity", "Quantidade na embalagem"),
    text("unit", "Unidade"),
    number("price", "Preço da embalagem (R$)"),
  ],
  "Bem doméstico": [
    text("place", "Local"),
    text("receipt", "Referência do comprovante"),
    date("due", "Fim da garantia"),
  ],
  "Manutenção residencial": [
    date("due", "Próxima manutenção"),
    text("notes", "Serviço"),
  ],
  "Consumo de água": [number("quantity", "Consumo (m³)")],
  "Consumo de energia": [number("quantity", "Consumo (kWh)")],
  Reforma: [date("due", "Prazo"), text("notes", "Escopo")],
  Veículo: [
    text("model", "Modelo e ano"),
    number("odometer", "Hodômetro (km)"),
  ],
  Abastecimento: [
    text("vehicle", "Veículo"),
    number("distance", "Distância desde o abastecimento anterior (km)"),
    number("liters", "Litros"),
    number("price", "Total pago (R$)"),
  ],
  Revisão: [
    text("vehicle", "Veículo"),
    date("due", "Próxima revisão"),
    number("odometer", "Hodômetro (km)"),
  ],
  "Documento veicular": [text("vehicle", "Veículo"), date("due", "Vencimento")],
  Viagem: [number("distance", "Distância (km)"), text("notes", "Trajeto")],
  "Despesa do veículo": [
    text("vehicle", "Veículo"),
    number("price", "Valor (R$)"),
  ],
  Imóvel: [
    text("reference", "Referência do imóvel"),
    number("price", "Valor de referência (R$)"),
  ],
  "Aluguel recebido": [
    text("property", "Imóvel"),
    number("price", "Valor (R$)"),
  ],
  "Despesa do imóvel": [
    text("property", "Imóvel"),
    number("price", "Valor (R$)"),
  ],
  Contrato: [
    text("property", "Imóvel"),
    date("due", "Fim da vigência"),
    text("notes", "Condições e referência"),
  ],
  Reajuste: [
    text("property", "Imóvel"),
    number("price", "Aluguel anterior (R$)"),
    number("rate", "Taxa acordada (%)"),
  ],
  "Manutenção do imóvel": [
    text("property", "Imóvel"),
    date("due", "Prazo"),
    text("notes", "Serviço"),
  ],
  Tarefa: [
    text("project", "Projeto"),
    date("due", "Prazo"),
    text("notes", "Observações"),
  ],
  Projeto: [date("due", "Prazo"), text("notes", "Objetivo")],
  "Bloco de notas": [text("notes", "Texto")],
  Hábito: [text("notes", "Registro do dia")],
  Horas: [text("project", "Projeto"), number("hours", "Horas registradas")],
  Atividade: [text("notes", "Descrição")],
  Animal: [
    text("tag", "Identificação"),
    text("mother", "Mãe"),
    text("father", "Pai"),
    text("breed", "Raça"),
  ],
  Piquete: [number("area", "Área (ha)"), text("notes", "Localização e uso")],
  "Evento reprodutivo": [
    text("tag", "Animal"),
    date("due", "Próxima observação"),
    text("notes", "Registro"),
  ],
  "Registro sanitário": [
    text("tag", "Animal ou lote"),
    date("due", "Próximo acompanhamento"),
    text("notes", "Registro fornecido pelo responsável"),
  ],
  "Máquina rural": [
    text("model", "Modelo"),
    number("hours", "Horas de uso"),
    date("due", "Próxima revisão"),
  ],
  Insumo: [
    number("quantity", "Quantidade"),
    text("unit", "Unidade"),
    date("due", "Validade"),
  ],
  "Operação de campo": [text("plot", "Talhão"), text("notes", "Atividade")],
  Chuva: [
    number("ml", "Precipitação (mm)"),
    text("plot", "Local do pluviômetro"),
  ],
  "Calculadora personalizada": [
    text("left", "Nome da entrada A"),
    text("right", "Nome da entrada B"),
    text("formula", "Fórmula, como =A1+B1"),
  ],
  Modelo: [text("notes", "Instruções reutilizáveis")],
  Recibo: [
    text("party", "Recebido de"),
    number("price", "Valor (R$)"),
    text("notes", "Referente a"),
  ],
  "Orçamento comercial": [
    text("party", "Cliente"),
    date("due", "Validade"),
    number("price", "Total (R$)"),
    text("notes", "Itens e condições"),
  ],
  "Ordem de serviço": [
    text("party", "Cliente"),
    date("due", "Prazo"),
    text("notes", "Serviço e condições"),
  ],
  Inventário: [text("notes", "Itens, quantidades e condições")],
  "Relatório personalizado": [text("notes", "Conteúdo do relatório")],
};
export function recordMeasures(
  kind: string,
  details: Record<string, string> = {},
): string[] {
  const n = (key: string) => Number(details[key] || 0);
  const pt = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 });
  const money = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
  if (kind === "Série" && n("sets") && n("reps") && details.kg)
    return [
      "Carga total: " + pt.format(n("sets") * n("reps") * n("kg")) + " kg",
    ];
  if (kind === "Atividade aeróbica" && n("distance") && n("minutes")) {
    const seconds = Math.round((n("minutes") * 60) / n("distance"));
    return [
      "Ritmo: " +
        Math.floor(seconds / 60) +
        ":" +
        String(seconds % 60).padStart(2, "0") +
        " min/km",
    ];
  }
  if (kind === "Abastecimento" && n("distance") && n("liters"))
    return [
      pt.format(n("distance") / n("liters")) + " km/L",
      ...(details.price
        ? [money.format(n("price") / n("distance")) + "/km"]
        : []),
    ];
  if (kind === "Preço de mercado" && n("quantity") && details.price)
    return [
      money.format(n("price") / n("quantity")) +
        "/" +
        (details.unit || "unidade"),
    ];
  if (kind === "Reajuste" && details.price && details.rate)
    return [
      "Valor reajustado: " + money.format(n("price") * (1 + n("rate") / 100)),
    ];
  return [];
}
