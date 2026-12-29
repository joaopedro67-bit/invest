import { localizedPortalTools } from "./portal-tools.en.ts";

type Field = [
  label: string,
  value: number,
  min: number,
  max: number,
  step?: string,
  options?: readonly string[],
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
  source?: [label: string, url: string];
};

export const usTools: Record<string, UsTool> = {
  "compound-interest-calculator": {
    title: "Compound Interest Calculator",
    description:
      "Calculate compound interest in US dollars with monthly contributions and an annual rate. See your estimated balance, contributions, and growth.",
    fields: [
      principal,
      deposit,
      ["Effective interest rate (%)", 5, -99, 100, "0.000001"],
      ["Duration", 10, 0, 1200],
      ["Rate period", 0, 0, 1, "1", ["Annual", "Monthly"]],
      ["Duration unit", 0, 0, 1, "1", ["Years", "Months"]],
      [
        "Contribution timing",
        0,
        0,
        1,
        "1",
        ["End of month", "Beginning of month"],
      ],
    ],
    method:
      "Annual effective rates are converted to equivalent monthly rates. Select a duration in years or months, and whether contributions earn interest starting at the beginning or end of each month.",
    example:
      "$1,000 growing at an effective 5% for one year, with no contributions, ends at $1,050.",
    question: "When do contributions begin earning interest?",
    answer:
      "A deposit made at the end of a month begins earning interest in the next month. Beginning-of-month deposits earn interest during the current month.",
  },
  "savings-calculator": {
    title: "Savings Goal Calculator",
    description:
      "Find how much you need to save per month or how long it will take to reach your savings goal. Start with your current balance and target amount.",
    fields: [
      ["Savings goal ($)", 5000, 1, 10000000, "0.01"],
      principal,
      ["Months until your deadline", 12, 1, 1200],
      [
        "Calculation mode",
        0,
        0,
        1,
        "1",
        ["Monthly contribution required", "Time to reach the goal"],
      ],
      [
        "Monthly contribution ($), for time-to-goal mode",
        250,
        0,
        10000000,
        "0.01",
      ],
    ],
    method:
      "Subtract saved money from the goal. Divide the remaining amount by the deadline for the required contribution, or divide by your monthly contribution for time to goal. Round up to the next cent or whole month.",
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
      "Estimate a fixed-rate monthly mortgage payment with your down payment, property taxes, insurance, and optional PMI or HOA dues.",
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
  "401k-calculator": {
    title: "401(k) Calculator With Employer Match",
    description:
      "Project a 401(k) balance in dollars using your salary, payroll contributions, employer match, and expected return.",
    fields: [
      principal,
      ["Annual eligible pay ($)", 60000, 0, 10000000, "0.01"],
      ["Your contribution (% of pay)", 6, 0, 100, "0.01"],
      [
        "Employer matches (% of your eligible contribution)",
        50,
        0,
        200,
        "0.01",
      ],
      ["Employer match applies up to (% of pay)", 6, 0, 100, "0.01"],
      effective,
      years,
    ],
    method:
      "The estimated match is eligible pay multiplied by the smaller of your contribution percentage and the match cap, multiplied by the employer match rate. We project flat pay, monthly contributions, and constant returns. The model assumes full vesting and excludes fees, taxes, and statutory caps.",
    example:
      "At $60,000 in pay, a 6% employee contribution, and a 50% match on the first 6%, annual employee contributions are $3,600 and the annual match is $1,800.",
    question: "Does the calculator check contribution limits or vesting?",
    answer:
      "The IRS announced a $25,500 base employee deferral limit for 2027. Catch-up amounts and eligibility depend on age and plan rules. This calculator does not apply those limits or check vesting. Review your plan before entering a percentage.",
    source: [
      "IRS 401(k) contribution limits for 2027",
      "https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500",
    ],
  },
  "roth-ira-calculator": {
    title: "Roth IRA Calculator",
    description:
      "Estimate potential Roth IRA savings from an existing balance, annual contributions, and a hypothetical return.",
    fields: [
      principal,
      ["Annual contribution ($)", 3000, 0, 100000, "0.01"],
      effective,
      years,
    ],
    method:
      "We apply the annual return to the account balance, then add your contribution at the end of each year. Enter a contribution you are eligible to make. The calculator uses no automatic income or contribution limits.",
    example:
      "With a $1,000 starting balance, a $3,000 year-end contribution, and a 5% return, the first-year balance is $4,050.",
    question: "Is all Roth IRA money available tax-free at any time?",
    answer:
      "Rules differ for contributions, conversions, and earnings. Qualified distributions must meet IRS requirements. This estimate does not calculate withdrawal taxes or penalties.",
    source: [
      "IRS Roth IRA overview",
      "https://www.irs.gov/retirement-plans/roth-iras",
    ],
  },
  "student-loan-calculator": {
    title: "Student Loan Payment Calculator",
    description:
      "Estimate the monthly payment and total interest on a fixed-rate student loan with a set payoff term.",
    fields: [
      ["Balance when repayment begins ($)", 25000, 1, 10000000, "0.01"],
      loanRate,
      ["Repayment term (months)", 120, 1, 600],
    ],
    method:
      "We model a single loan with a constant rate and equal monthly payments. Enter the balance at the start of repayment. The estimate excludes fees, daily-interest timing, pauses, income-driven plans, and forgiveness.",
    example:
      "A $25,000 balance at a fixed 6% over 120 months costs about $277.55 a month, with about $8,306.15 in total interest.",
    question: "Can this model income-driven repayment?",
    answer:
      "Use the federal Loan Simulator for eligibility and federal repayment comparisons. This tool models a fixed payment and term.",
    source: [
      "Federal Student Aid Loan Simulator",
      "https://studentaid.gov/loan-simulator/",
    ],
  },
  "mortgage-refinance-calculator": {
    title: "Mortgage Refinance Calculator",
    description:
      "Compare an existing mortgage with a fixed-rate refinance, including closing costs, remaining payments, and a simple break-even estimate.",
    fields: [
      ["Remaining mortgage balance ($)", 250000, 1, 10000000, "0.01"],
      ["Current annual interest rate (%)", 7, 0, 100, "0.001"],
      ["Months remaining on current loan", 300, 1, 600],
      ["New annual interest rate (%)", 6, 0, 100, "0.001"],
      ["New term (months)", 300, 1, 600],
      ["Closing costs paid upfront ($)", 5000, 0, 1000000, "0.01"],
    ],
    method:
      "Both loans use the same principal, with closing costs paid upfront. Compare principal and interest payments, then compare the total remaining payments on each loan plus costs. The simple break-even estimate divides closing costs by monthly savings and only applies during the shared payment period.",
    example:
      "If refinancing saves $200 per month and costs $5,000 upfront, the simple break-even is 25 months, provided both loans would still be in repayment.",
    question: "Can a refinance with a lower monthly payment cost more overall?",
    answer:
      "Yes. A longer term may increase total interest even at a lower payment. The comparison excludes taxes, insurance, cash-out, and the time value of money.",
    source: [
      "CFPB mortgage resources",
      "https://www.consumerfinance.gov/consumer-tools/mortgages/",
    ],
  },
  "apy-calculator": {
    title: "APY Calculator",
    description:
      "Convert a nominal annual interest rate to annual percentage yield and estimate interest earned on a deposit over one year.",
    fields: [
      principal,
      ["Nominal annual interest rate (%)", 5, 0, 100, "0.01"],
      ["Compounding periods per year (e.g. 12 monthly, 365 daily)", 12, 1, 365],
    ],
    method:
      "APY is (1 + annual rate ÷ periods) raised to the number of periods, minus 1. The estimate assumes a constant balance apart from earned interest, no fees, and a rate that stays fixed for one year.",
    example:
      "A nominal 5% rate compounded monthly gives about 5.1162% APY and earns about $51.16 on $1,000 over one year.",
    question: "What if my bank already lists an APY?",
    answer:
      "That number already includes compounding. This tool expects the nominal annual rate. Variable rates and fees can change your actual earnings.",
    source: [
      "CFPB Truth in Savings APY calculation",
      "https://www.consumerfinance.gov/rules-policy/regulations/1030/a/",
    ],
  },
  "monthly-budget-calculator": {
    title: "Monthly Budget Calculator",
    description:
      "Compare take-home pay with fixed and variable expenses and see what remains after your savings goal.",
    fields: [
      ["Monthly take-home pay ($)", 3500, 0.01, 1000000, "0.01"],
      ["Fixed monthly expenses ($)", 1700, 0, 1000000, "0.01"],
      ["Variable monthly expenses ($)", 900, 0, 1000000, "0.01"],
      ["Monthly savings goal ($)", 300, 0, 1000000, "0.01"],
    ],
    method:
      "Add fixed and variable expenses, subtract the total from income, then subtract the savings goal.",
    example:
      "With $3,500 in pay, $2,600 in expenses, and a $300 savings goal, $600 remains after setting aside savings.",
    question: "Where should I enter a yearly bill?",
    answer:
      "Divide a predictable annual bill by 12 to set aside an equivalent amount each month.",
  },
  "emergency-fund-calculator": {
    title: "Emergency Fund Calculator",
    description:
      "Estimate a savings target based on essential expenses, existing savings, and your own timeline.",
    fields: [
      ["Essential monthly expenses ($)", 2000, 0.01, 1000000, "0.01"],
      ["Months of expenses to cover", 3, 1, 120],
      ["Already saved ($)", 1200, 0, 1000000, "0.01"],
      ["Months to reach your goal", 12, 1, 1200],
    ],
    method:
      "Multiply essential monthly expenses by the months you want to cover. Subtract what you saved, divide the remainder by your timeline, and round up to the next cent.",
    example:
      "Three months of $2,000 expenses means a $6,000 goal. If you already have $1,200, save $400 a month for 12 months to reach it.",
    question: "Do I need to use the example number of months?",
    answer:
      "Choose a number that reflects your circumstances. The example is an editable assumption.",
  },
  "installments-vs-upfront-calculator": {
    title: "Installments vs. Upfront Payment Calculator",
    description:
      "Compare an upfront price with equal installment payments and see the total cost difference.",
    fields: [
      ["Upfront price ($)", 900, 0.01, 1000000, "0.01"],
      ["Each installment ($)", 85, 0.01, 1000000, "0.01"],
      ["Number of installments", 12, 1, 1200],
    ],
    method:
      "Multiply the installment by the number of payments and compare the total with the upfront price. Include any fees in the prices you enter.",
    example:
      "Twelve payments of $85 total $1,020, which is $120 more than paying $900 upfront.",
    question: "What does a negative difference mean?",
    answer:
      "The installment total is lower than the upfront amount you entered. Check that both scenarios include the same items and fees.",
  },
  "spending-cut-calculator": {
    title: "Spending Cut Calculator",
    description:
      "See how reducing a monthly expense changes your cash flow and estimated yearly savings.",
    fields: [
      ["Monthly take-home pay ($)", 3500, 0, 1000000, "0.01"],
      ["Current monthly expenses ($)", 3100, 0, 1000000, "0.01"],
      ["Planned monthly reduction ($)", 50, 0, 1000000, "0.01"],
    ],
    method:
      "Subtract current expenses from take-home pay. Add the planned reduction to see the new balance. Multiply the reduction by 12 for the yearly estimate.",
    example:
      "With pay of $3,500 and expenses of $3,100, a $50 cut increases monthly cash left from $400 to $450 and saves $600 over a year.",
    question: "What if the expense changes each month?",
    answer:
      "Try separate scenarios for your typical and higher-cost months to see how the range affects your budget.",
  },
  "credit-card-payoff-calculator": {
    title: "Credit Card Payoff Calculator",
    description:
      "Compare payoff time and total interest on a credit card balance with and without a fixed extra monthly payment.",
    fields: [
      ["Credit card balance ($)", 4000, 0.01, 1000000, "0.01"],
      ["Annual percentage rate (APR %)", 24, 0, 100, "0.001"],
      ["Current monthly payment ($)", 200, 0.01, 1000000, "0.01"],
      ["Extra monthly payment ($)", 75, 0, 1000000, "0.01"],
    ],
    method:
      "We model monthly interest as APR divided by 12, round interest to cents each month, and apply the payment at month-end. We compare the same balance at two fixed payment amounts without new spending or fees.",
    example:
      "At 0% APR, a $1,200 balance takes 12 months to pay at $100 per month, or 8 months if you add $50 per month.",
    question: "Why can my actual statement differ?",
    answer:
      "Issuers generally compute interest from daily balances. The estimate also excludes rate changes, varying minimum payments, fees, and new charges.",
    source: [
      "CFPB credit card resources",
      "https://www.consumerfinance.gov/consumer-tools/credit-cards/",
    ],
  },
  "feed-cost-and-conversion-calculator": {
    title: "Feed Cost and Feed Conversion Calculator",
    description:
      "Estimate feed use and cost for a batch of animals, along with feed conversion and the cost of weight gain.",
    fields: [
      ["Animals in batch", 30, 1, 1000000],
      ["Daily feed per animal (kg)", 2, 0.001, 10000, "any"],
      ["Days", 30, 1, 36500],
      ["Feed price ($)", 30, 0.01, 1000000, "0.01"],
      ["Price applies to", 1, 0, 1, "1", ["One kilogram", "One bag"]],
      [
        "Weight per bag (kg, or zero for price per kg without a bag)",
        25,
        0,
        100000,
        "any",
      ],
      [
        "Total weight gain per animal during the period (kg)",
        15,
        0.001,
        1000000,
        "any",
      ],
    ],
    method:
      "Multiply daily feed per animal by the head count and days. Divide a bag price by its weight to get the price per kilogram. Feed conversion divides daily consumption accumulated over the period by gain per animal.",
    example:
      "Thirty animals eating 2 kg a day for 30 days use 1,800 kg or 72 bags of 25 kg. At $30 a bag the cost is $2,160.",
    question: "Does the cost include partial bags?",
    answer:
      "Yes. The equivalent number of bags can be fractional. Track whole-bag purchases separately if that is how the supplier charges you.",
  },
  "livestock-loss-calculator": {
    title: "Livestock Loss and Mortality Calculator",
    description:
      "Compare animals remaining, cost per survivor, and estimated financial results after batch losses.",
    fields: [
      ["Animals at the start", 100, 1, 1000000],
      ["Expected losses (%)", 5, 0, 100, "any"],
      ["Total batch cost ($)", 6000, 0, 10000000, "0.01"],
      ["Sale price per surviving animal ($)", 100, 0, 1000000, "0.01"],
    ],
    method:
      "Round expected losses to a whole number of animals. Hold the total batch cost constant and compare revenue and profit with and without losses.",
    example:
      "A loss of 5% on 100 animals leaves 95. At $100 per head the estimated loss in revenue is $500.",
    question: "What happens if no animals are left?",
    answer:
      "The estimate includes your full batch cost and zero sales. Cost per survivor is omitted because there are no survivors.",
  },
  "feed-and-egg-unit-converter": {
    title: "Feed and Egg Unit Cost Converter",
    description:
      "Convert quantities and costs among kilograms, feed bags, eggs, dozens, and cases.",
    fields: [
      ["Quantity in the selected unit", 1, 0.001, 10000000, "any"],
      [
        "Unit",
        1,
        0,
        4,
        "1",
        ["Kilograms", "Feed bags", "Eggs", "Dozens", "Cases of eggs"],
      ],
      ["Weight per feed bag (kg)", 25, 0.001, 100000, "any"],
      ["Eggs per case", 30, 1, 100000],
      ["Total price ($)", 30, 0, 10000000, "0.01"],
    ],
    method:
      "Convert the quantity to kilograms or eggs and divide the total price by the corresponding quantity. Use your package size to estimate the equivalent number of bags or cases.",
    example:
      "One 25 kg bag costing $30 costs $1.20 per kilogram. One case of 30 eggs equals 2.5 dozen.",
    question: "Can I enter part of a bag or a case?",
    answer:
      "Yes. Enter a fractional quantity and its total price to calculate the equivalent unit cost.",
  },
  "livestock-production-calculator": {
    title: "Livestock Production and Finishing Calculator",
    description:
      "Estimate weight gain or egg production, feed required, and the batch’s revenue, costs, and profit.",
    fields: [
      ["Animals", 10, 1, 1000000],
      ["Duration", 30, 0.001, 36500, "any"],
      [
        "Initial weight per animal (kg, ignored for egg production)",
        75,
        0,
        100000,
        "any",
      ],
      [
        "Daily gain (kg per animal) or eggs per bird per day",
        1,
        0,
        1000,
        "any",
      ],
      ["Feed amount in the selected unit", 2, 0, 100000000, "any"],
      [
        "Feed amount applies to",
        0,
        0,
        2,
        "1",
        [
          "Kilograms per animal per day",
          "Kilograms per animal per 30 days",
          "Bags for the whole batch over the period",
        ],
      ],
      ["Weight per bag (kg)", 25, 0.001, 100000, "any"],
      ["Feed price ($)", 30, 0, 1000000, "0.01"],
      ["Feed price applies to", 1, 0, 1, "1", ["One kilogram", "One bag"]],
      ["Charge for whole bags only?", 0, 0, 1, "1", ["No", "Yes"]],
      ["Sale price per selected unit ($)", 3, 0, 1000000, "0.01"],
      ["Sale unit", 0, 0, 3, "1", ["Kilogram", "Animal", "Egg", "Dozen eggs"]],
      ["Animal purchase or acquisition ($)", 500, 0, 10000000, "0.01"],
      ["Duration unit", 0, 0, 1, "1", ["Days", "30-day months"]],
      ["Health and veterinary costs ($)", 0, 0, 10000000, "0.01"],
      ["Labor and management costs ($)", 0, 0, 10000000, "0.01"],
      ["Transport and other costs ($)", 0, 0, 10000000, "0.01"],
    ],
    method:
      "Use a 30-day month for monthly feed assumptions. Compute feed weight and cost, apply the sale unit to estimated output, then subtract feed and other costs from revenue.",
    example:
      "Ten animals gaining 1 kg a day for 30 days gain 300 kg across the batch. At 2 kg of feed per animal daily, they consume 600 kg of feed.",
    question: "Are the default inputs recommended for my animals?",
    answer:
      "These are illustrative values, not feeding recommendations. Replace them with assumptions appropriate for the animals, production stage, and local conditions.",
  },
  "overtime-pay-calculator": {
    title: "Overtime Pay Calculator",
    description:
      "Estimate gross pay from regular hours, overtime hours, and an editable overtime multiplier.",
    fields: [
      ["Hourly base pay ($)", 20, 0, 100000, "0.01"],
      ["Regular hours in the pay period", 40, 0, 1000, "any"],
      ["Overtime hours in the pay period", 5, 0, 1000, "any"],
      ["Overtime pay multiplier", 1.5, 1, 10, "any"],
    ],
    method:
      "Multiply hourly pay by regular hours. Overtime pay equals hourly pay multiplied by overtime hours and the selected multiplier. Add the two amounts for gross pay.",
    example:
      "At $20 an hour, 40 regular hours and 5 overtime hours at 1.5 times regular pay equal $950 gross.",
    question: "Does it determine my legal overtime eligibility?",
    answer:
      "No. Enter the hours and multiplier that apply to your circumstances. Eligibility and applicable rates depend on your employment and jurisdiction.",
  },
  "take-home-pay-calculator": {
    title: "Take-Home Pay Calculator",
    description:
      "Estimate net pay after the taxes, insurance, retirement deductions, and other payroll deductions you enter.",
    fields: [
      ["Gross pay for the pay period ($)", 3000, 0, 1000000, "0.01"],
      ["Total tax withholding ($)", 450, 0, 1000000, "0.01"],
      ["Insurance and benefit deductions ($)", 150, 0, 1000000, "0.01"],
      ["Retirement and other deductions ($)", 100, 0, 1000000, "0.01"],
    ],
    method:
      "Subtract the sum of all deductions from gross pay. This is a manual pay-stub estimate; it does not calculate federal or state withholding.",
    example:
      "Gross pay of $3,000 less $700 in deductions gives $2,300 take-home pay.",
    question: "Should I enter percentages or dollar amounts?",
    answer:
      "Enter the dollar amounts for the same pay period using your actual pay-stub figures.",
  },
  "cattle-carcass-cost-calculator": {
    title: "Cattle Carcass Cost Calculator",
    description:
      "Estimate carcass weight and cost per pound using live weight and your assumed dressing percentage.",
    fields: [
      ["Total live weight (lb)", 1200, 0.01, 100000000, "any"],
      ["Dressing percentage (%)", 60, 0.01, 100, "any"],
      ["Total costs ($)", 1600, 0, 100000000, "0.01"],
    ],
    method:
      "Multiply live weight by the entered dressing percentage to obtain estimated carcass weight. Divide cost by carcass weight in pounds.",
    example:
      "1,200 lb at 60% gives 720 lb of estimated carcass weight. A $1,600 total cost is about $2.22 per pound.",
    question: "Does the calculator supply a guaranteed dressing percentage?",
    answer:
      "No. Enter an estimate suited to the animals and their conditions. Actual yield can vary.",
  },
  "land-area-converter-calculator": {
    title: "Acres and Hectares Converter",
    description:
      "Convert land area between acres, hectares, and square meters.",
    fields: [
      ["Area", 1, 0, 100000000, "any"],
      ["Original unit", 0, 0, 2, "1", ["Acres", "Hectares", "Square meters"]],
    ],
    method:
      "Convert to square meters first using 4,046.8564224 square meters per international acre and 10,000 square meters per hectare. Divide by the target unit factor.",
    example: "One hectare is about 2.4711 international acres.",
    question: "Can I use fractions?",
    answer: "Yes. The input accepts decimal area values.",
  },
};

const exampleNumber = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 4,
});
const exampleDollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
for (const [slug, tool] of Object.entries(localizedPortalTools)) {
  usTools[slug] = {
    title: tool.title,
    description: tool.method,
    fields: tool.source.fields.map(
      ({ example, min, max, integer, options }, index) => [
        tool.labels[index],
        example,
        min,
        max,
        integer ? "1" : "any",
        options ? tool.options : undefined,
      ],
    ),
    method: tool.method,
    example:
      "Using the example inputs in the form: " +
      tool.results
        .map(
          (label, index) =>
            label.replace(/^\$/, "") +
            " " +
            (label.startsWith("$") ? exampleDollars : exampleNumber).format(
              tool.example[index],
            ) +
            (label.endsWith("(%)") ? "%" : ""),
        )
        .join("; ") +
      ".",
    question: "Can I use my own values?",
    answer:
      "Yes. Replace the example inputs with figures in the units shown. Monetary inputs and results use U.S. dollars.",
  };
}
