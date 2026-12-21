export function planBudget({
  income,
  fixed,
  variable,
  savings,
}: Record<string, number>) {
  if (
    ![income, fixed, variable, savings].every(
      (n) => Number.isSafeInteger(n) && n >= 0 && n <= 1e11,
    ) ||
    income === 0
  )
    throw new RangeError("Confira a renda e os valores mensais.");
  const expenses = fixed + variable;
  const balance = income - expenses;
  return {
    expenses,
    balance,
    afterGoal: balance - savings,
    share: expenses / income,
  };
}

export function comparePayments(cash: number, payment: number, count: number) {
  const total = payment * count;
  const difference = total - cash;
  let monthlyRate: number | null = difference < 0 ? null : 0;
  if (difference > 0) {
    let low = 0;
    let high = payment / cash;
    // The present value of the fixed payments decreases as the rate rises.
    for (let step = 0; step < 64; step++) {
      const rate = (low + high) / 2;
      const present = (payment * -Math.expm1(-count * Math.log1p(rate))) / rate;
      if (present > cash) low = rate;
      else high = rate;
    }
    monthlyRate = (low + high) / 2;
  }
  return { total, difference, relative: difference / cash, monthlyRate };
}

export function planReserve(
  expenses: number,
  months: number,
  saved: number,
  deadline: number,
) {
  const goal = expenses * months;
  const remaining = Math.max(0, goal - saved);
  return { goal, remaining, monthly: Math.ceil(remaining / deadline) };
}

export function planSpending(income: number, expenses: number, cut: number) {
  const before = income - expenses;
  return { before, after: before + cut, yearly: cut * 12 };
}

export function planDebt(
  { debt, rate, payment, term, extra = 0 }: Record<string, number>,
  rateDivisor = 10000,
) {
  // Valores monetários em centavos, taxa em centésimos de ponto percentual.
  if (
    ![debt, rate, extra].every(Number.isSafeInteger) ||
    debt < 1 ||
    debt > 1e11 ||
    rate < 0 ||
    rate > rateDivisor ||
    extra < 0 ||
    extra > 1e11
  )
    throw new RangeError("Revise o saldo, a taxa e o valor extra.");
  const interest = (balance: number) =>
    Math.floor((balance * rate + rateDivisor / 2) / rateDivisor);
  if (term !== undefined) {
    if (
      payment !== undefined ||
      !Number.isInteger(term) ||
      term < 1 ||
      term > 1200
    )
      throw new RangeError("Informe um prazo de 1 a 1.200 meses.");
    // Menor parcela fixa em centavos que quita dentro do prazo, inclusive a juros zero.
    let low = interest(debt) + 1,
      high = debt + interest(debt);
    while (low < high) {
      const mid = Math.floor((low + high) / 2);
      let balance = debt;
      for (let i = 0; i < term && balance > 0; i++)
        balance += interest(balance) - mid;
      if (balance > 0) low = mid + 1;
      else high = mid;
    }
    payment = low;
  }
  if (
    !Number.isSafeInteger(payment) ||
    payment <= interest(debt) ||
    payment > 2e11
  )
    throw new RangeError("A parcela precisa superar os juros do primeiro mês.");
  function schedule(amount: number) {
    let balance = debt,
      months = 0,
      total = 0;
    while (balance > 0 && months < 1200) {
      const charge = interest(balance);
      total += charge;
      balance += charge - amount;
      months++;
    }
    if (balance > 0)
      throw new RangeError(
        "O prazo supera 1.200 meses. Revise a parcela ou a taxa.",
      );
    return { months, total };
  }
  const current = schedule(payment),
    accelerated = schedule(payment + extra);
  return {
    payment,
    current,
    accelerated,
    savings: current.total - accelerated.total,
    monthsSaved: current.months - accelerated.months,
  };
}

export function planFeed({
  animals,
  intake,
  days,
  kgPrice,
  bagPrice,
  weight,
  gain,
}: Record<string, number>) {
  if (
    !Number.isInteger(animals) ||
    !Number.isInteger(days) ||
    animals > 1e6 ||
    days > 36500 ||
    (kgPrice === undefined) === (bagPrice === undefined) ||
    (bagPrice !== undefined && weight === undefined) ||
    ![animals, intake, days, gain, weight ?? 1, kgPrice ?? bagPrice].every(
      (n) => Number.isFinite(n) && n > 0,
    )
  )
    throw new RangeError("Revise as quantidades e o preço da ração.");
  const kg = animals * intake * days;
  const unit = kgPrice ?? bagPrice / weight;
  const daily = animals * intake * unit;
  const total = kg * unit;
  const ratio = (intake * days) / gain;
  const result = {
    kg,
    bags: weight === undefined ? undefined : kg / weight,
    daily,
    total,
    perAnimal: total / animals,
    ratio,
    perGain: ratio * unit,
  };
  if (
    Object.values(result).some(
      (n) => n !== undefined && (!Number.isFinite(n) || n <= 0 || n > 1e14),
    )
  )
    throw new RangeError(
      "Resultado fora dos limites. Revise as unidades e os valores.",
    );
  return result;
}
