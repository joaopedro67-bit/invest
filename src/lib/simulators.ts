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
