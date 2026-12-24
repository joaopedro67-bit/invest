export function calculate(op: string, x: number, y: number) {
  switch (op) {
    case "sub":
      return x - y;
    case "mul":
      return x * y;
    case "div":
      return x / y;
    case "compound":
      return x * 1.01 ** y;
    case "simple":
      return x * (1 + y / 100);
    case "discount":
      return x / (1 + y / 100);
    case "pct":
      return (x * y) / 100;
    case "yield":
      return (y / x) * 100;
    case "growth":
      return x * (1 + y / 100);
    case "real":
      return ((x - y) / (100 + y)) * 100;
    case "sequence":
      return (x * 0.8 - y) * 1.25 - y;
    case "recovery":
      return ((x * y) / 100 / (x * (1 - y / 100))) * 100;
    default:
      throw Error(op);
  }
}
