type Field = [
  label: string,
  value: number,
  min: number,
  max: number,
  step?: string,
];

const principal: Field = ["Starting balance ($)", 1000, 0, 10000000, "0.01"];
const deposit: Field = ["Monthly contribution ($)", 100, 0, 1000000, "0.01"];
const effective: Field = ["Effective annual return (%)", 5, -99, 100, "0.01"];
const years: Field = ["Years", 10, 1, 100];
const loanRate: Field = ["Annual interest rate (%)", 6, 0, 100, "0.001"];

export type UsTool = {
  title: string;
  description: string;
  fields: Field[];
  method: string;
  example: string;
  question: string;
  answer: string;
};

export const usTools: Record<string, UsTool> = {
  "compound-interest-calculator": {
    title: "Compound Interest Calculator",
    description:
      "Calculate compound interest in US dollars with monthly contributions and an annual rate. See your estimated balance, contributions, and growth.",
    fields: [principal, deposit, effective, years],
    method:
      "We convert the effective annual rate to an equivalent monthly rate. Contributions are added at the end of each month.",
    example:
      "$1,000 growing at an effective 5% for one year, with no contributions, ends at $1,050.",
    question: "When do contributions begin earning interest?",
    answer:
      "A deposit made at the end of a month begins earning interest in the following month.",
  },
  "savings-calculator": {
    title: "Savings Goal Calculator",
    description:
      "Find how much to save each month to reach a goal based on your starting balance and deadline.",
    fields: [
      ["Savings goal ($)", 5000, 1, 10000000, "0.01"],
      principal,
      ["Months until your deadline", 12, 1, 1200],
    ],
    method:
      "We subtract savings you already have from your goal, then divide the remainder by the number of months. We round the contribution up to the nearest cent.",
    example:
      "With a $5,000 goal, $1,000 already saved, and 12 months to go, set aside $333.34 per month.",
    question: "Does the result include interest?",
    answer:
      "This calculation uses your contributions alone. Use the compound interest calculator to model interest on savings.",
  },
  "investment-calculator": {
    title: "Investment Growth Calculator",
    description:
      "Compare two hypothetical investment return scenarios in US dollars using the same starting balance, monthly deposits, and timeline.",
    fields: [
      principal,
      deposit,
      years,
      ["Scenario A annual return (%)", 3, -99, 100, "0.01"],
      ["Scenario B annual return (%)", 7, -99, 100, "0.01"],
    ],
    method:
      "Both scenarios use monthly compounding at equivalent monthly rates and deposits at month-end. The projection excludes taxes, fees, volatility, and inflation.",
    example:
      "With $1,000 and no deposits over one year, a hypothetical 3% return gives $1,030, while 7% gives $1,070.",
    question: "How should I interpret the difference?",
    answer:
      "It shows the effect of the return assumptions. Real investment prices and returns can vary, including losses.",
  },
  "mortgage-calculator": {
    title: "Fixed-Rate Mortgage Calculator",
    description:
      "Estimate monthly mortgage principal, interest, and housing costs with down payment, term, property tax, insurance, and optional monthly charges.",
    fields: [
      ["Home price ($)", 350000, 1, 10000000, "0.01"],
      ["Down payment ($)", 70000, 0, 10000000, "0.01"],
      loanRate,
      ["Loan term (years)", 30, 1, 50],
      [
        "Annual property tax and homeowners insurance ($)",
        3600,
        0,
        1000000,
        "0.01",
      ],
      [
        "Other monthly costs, such as HOA dues or PMI ($)",
        0,
        0,
        100000,
        "0.01",
      ],
    ],
    method:
      "This fixed-rate model divides the annual note rate by 12 and amortizes the borrowed balance over the term. The housing estimate adds monthly portions of tax and insurance plus other monthly costs you enter.",
    example:
      "A $280,000 loan at 6% for 30 years costs about $1,678.74 per month in principal and interest. Adding $300 in monthly tax and insurance brings it to $1,978.74.",
    question: "Which rate should I enter?",
    answer:
      "Use the loan's annual interest rate. The APR can include certain fees and serves a different purpose when comparing offers.",
  },
  "loan-calculator": {
    title: "Fixed Payment Loan Calculator",
    description:
      "Estimate the monthly payment, total interest, and total repaid for a fixed-rate installment loan in US dollars.",
    fields: [
      ["Amount borrowed ($)", 10000, 1, 10000000, "0.01"],
      loanRate,
      ["Term (months)", 36, 1, 600],
    ],
    method:
      "The payment amortizes your balance at the annual note rate divided by 12. A zero-interest loan divides the loan amount evenly across monthly payments. Fees are excluded.",
    example:
      "A $10,000 loan at 6% over 36 months costs approximately $304.22 monthly.",
    question: "Will a lender quote the same total?",
    answer:
      "Fees, payment dates, and lender rounding can affect the actual total. Compare your result with the lender's disclosures.",
  },
  "retirement-calculator": {
    title: "Retirement Savings Calculator",
    description:
      "Project your retirement savings in future dollars and today’s purchasing power with monthly deposits, return, and inflation assumptions.",
    fields: [
      principal,
      deposit,
      effective,
      years,
      ["Annual inflation (%)", 2.5, 0, 100, "0.01"],
    ],
    method:
      "The account compounds at an equivalent monthly rate. We divide the projected balance by cumulative inflation to show its purchasing power in today's dollars.",
    example:
      "$1,000 with no deposits, 5% effective growth, and 5% inflation for one year gives $1,050 in future dollars, worth $1,000 today.",
    question: "Does this estimate Social Security or taxes?",
    answer:
      "This is a savings projection. Social Security, employer matches, taxes, fees, and withdrawals are outside the model.",
  },
  "inflation-calculator": {
    title: "Inflation and Purchasing Power Calculator",
    description:
      "Estimate the future cost of a purchase and the purchasing power of your dollars under an assumed annual inflation rate.",
    fields: [
      ["Amount today ($)", 100, 0, 10000000, "0.01"],
      ["Annual inflation (%)", 3, -99, 100, "0.01"],
      years,
    ],
    method:
      "We multiply today's cost by the compounded inflation factor. Dividing the original dollar amount by that factor shows its future purchasing power expressed in today's dollars.",
    example:
      "At 3% inflation, a basket costing $100 today costs $103 in one year. An unchanged $100 would buy about $97.09 in today's terms.",
    question: "Does the calculator use historical inflation data?",
    answer:
      "Enter a hypothetical rate for your scenario. Prices in your personal budget may move differently from a national index.",
  },
};
