import { expansion } from "./expansion.ts";
import { evaluate, portal } from "../lib/portal.ts";

type Translation = [
  original: string,
  route: string,
  title: string,
  inputs: string,
  outputs: string,
  method: string,
];

// A leading $ identifies currency results. A trailing % identifies percentage-point results.
const optionCopy: Record<string, readonly string[]> = {
  "financiamento-veiculos": ["Fixed payment", "Fixed principal"],
  "financiamento-imobiliario": ["Fixed principal", "Fixed payment"],
  "produtividade-graos": ["Soybeans", "Corn", "Wheat"],
};

const translations: Translation[] = [
  ...expansion.map(
    ({ tool, route, enTitle, inputs, outputs, methodEn }): Translation => [
      tool.slug,
      route,
      enTitle,
      inputs,
      outputs,
      methodEn,
    ],
  ),
  [
    "financiamento-veiculos",
    "auto-loan",
    "Auto Loan Calculator",
    "Vehicle price ($);Down payment ($);Effective monthly interest (%);Months;Payment method",
    "$First payment;$Last payment;$Total interest;$Total loan payments;$Total including down payment",
    "Subtract the down payment from the vehicle price. Choose equal monthly payments or equal principal with declining interest. Taxes, fees, and insurance are excluded.",
  ],
  [
    "financiamento-imobiliario",
    "home-loan-amortization",
    "Home Loan Amortization Calculator",
    "Property price ($);Down payment ($);Effective monthly interest (%);Months;Payment method",
    "$First payment;$Last payment;$Total interest;$Total loan payments;$Total including down payment",
    "Compare equal monthly payments or equal principal payments for a home loan. Payments reflect principal and interest only.",
  ],
  [
    "sac-price",
    "loan-payment-comparison",
    "Loan Payment Comparison Calculator",
    "Purchase price ($);Down payment ($);Effective monthly interest (%);Months",
    "$First fixed-principal payment;$First fixed payment;$Total interest with fixed principal;$Total interest with fixed payments;$Interest difference",
    "Compare equal principal with declining interest against equal payments that combine principal and interest.",
  ],
  [
    "produtividade-graos",
    "grain-yield",
    "Grain Yield Calculator",
    "Crop;Harvested area (ha);Net harvested weight (kg);Weight per bag (kg)",
    "Yield (kg/ha);Equivalent bags;Bags per hectare;Harvest (metric tons);Yield (lb/acre)",
    "Divide net grain weight by harvested area and by your selected bag size. The pounds per acre figure uses 0.40468564224 hectares per acre and 0.45359237 kg per pound. Bag count depends on your selected weight, not a standard bushel.",
  ],
  [
    "aposentadoria",
    "retirement-income",
    "Retirement Income Calculator",
    "Current savings ($);Desired monthly supplemental income ($);Years until retirement;Years of withdrawals;Net annual return after inflation (%)",
    "$Target balance at retirement;$Monthly contribution needed",
    "Estimate the balance needed for end-of-month withdrawals over a fixed period, then estimate how much to save each month. Inputs use purchasing power in today's dollars.",
  ],
  [
    "gasolina-etanol",
    "fuel-price-comparison",
    "Gasoline vs. Ethanol Cost Calculator",
    "Gasoline price ($/L);Gasoline fuel efficiency (km/L);Ethanol blend price ($/L);Ethanol blend fuel efficiency (km/L);Distance (km)",
    "$Gasoline cost per km;$Ethanol blend cost per km;$Gasoline trip cost;$Ethanol blend trip cost;$Break-even ethanol blend price per liter",
    "Divide each fuel price per liter by fuel efficiency. The break-even price gives the same cost per distance for the two fuels.",
  ],

  [
    "aluguel-ou-compra",
    "rent-vs-buy",
    "Rent vs. Buy Calculator",
    "Home price ($);Monthly rent ($);Owner-only monthly costs ($);Annual appreciation (%);Net annual investment return (%);Months",
    "$Buying;$Renting;$Buying minus renting",
    "Compare the projected value of buying outright with investing the purchase price and paying rent over the same period.",
  ],
  [
    "independencia-financeira",
    "financial-independence",
    "Financial Independence Calculator",
    "Monthly spending ($);Hypothetical annual withdrawal rate (%);Current assets ($)",
    "$Target portfolio;$Amount still needed",
    "Divide annual spending by the assumed withdrawal rate and subtract your current assets to estimate the gap.",
  ],
  [
    "energia-eletrica",
    "electricity-cost",
    "Electricity Cost Calculator",
    "Power per appliance (W);Appliances;Hours per day;Days;Electricity rate ($/kWh)",
    "Energy use (kWh);$Electricity cost",
    "Convert watts to kilowatts, multiply by all operating hours and appliances, then apply the price per kilowatt-hour.",
  ],
  [
    "consumo-combustivel",
    "fuel-cost",
    "Fuel Cost Calculator",
    "Total distance (km);Fuel efficiency (km/L);Fuel price ($/L)",
    "Fuel used (L);$Total fuel cost;$Fuel cost per kilometer",
    "Divide distance by fuel efficiency to get liters, then multiply by fuel price.",
  ],
  [
    "custo-viagem",
    "trip-cost",
    "Road Trip Cost Calculator",
    "Total distance (km);Fuel efficiency (km/L);Fuel price ($/L);Tolls ($);Lodging and other shared costs ($);Travelers",
    "$Fuel cost;$Total cost;$Cost per traveler",
    "Add fuel, tolls, and shared expenses together and divide the total by the number of travelers.",
  ],
  [
    "assinaturas",
    "subscription-cost",
    "Subscription Cost Calculator",
    "Monthly subscriptions ($);Annual subscriptions ($);Monthly subscriptions to cancel ($)",
    "$Monthly average;$Annual total;$Annual savings;$New annual total",
    "Annualize monthly bills and add annual bills. Multiply monthly cancellations by 12 to estimate yearly savings.",
  ],
  [
    "reajuste-salarial",
    "salary-raise",
    "Salary Raise Calculator",
    "Current monthly pay ($);Raise (%);Inflation over the same period (%)",
    "$Increase;$New monthly pay;Real pay change (%)",
    "Apply the raise to current pay and compare the resulting increase with inflation over the same period.",
  ],
  [
    "descontos-porcentagens",
    "percentage-discount",
    "Percentage and Discount Calculator",
    "Original price ($);Percentage (%)",
    "$Percentage amount;$Price after discount;$Price after increase",
    "Multiply the original price by the percentage, then subtract or add that amount.",
  ],
  [
    "lucro-bovinos",
    "cattle-profit",
    "Cattle Profit Calculator",
    "Animals;Purchase price per head ($);Sale price per head ($);Total operating costs including losses ($)",
    "$Revenue;$Total cost;$Estimated profit;$Profit per head;$Break-even price per head;$Profit if sale prices fall 5% and operating costs rise 10%",
    "Compare sale proceeds with animal purchases and operating costs. Divide the difference by the number of animals. The stress test holds purchase costs fixed while lowering sale prices by 5% and raising operating costs by 10%.",
  ],
  [
    "producao-leiteira",
    "dairy-production",
    "Dairy Production and Cost Calculator",
    "Lactating cows;Liters per cow per day;Days;Sale price per liter ($);Total costs for the period ($)",
    "Milk volume (L);$Revenue;$Cost per liter;$Estimated profit;$Margin per liter;$Profit per cow for the period;$Profit if milk prices fall 5% and costs rise 10%",
    "Multiply cows, production per cow, and days to estimate volume. Compare revenue at the entered price with total costs. The stress test holds volume steady, cuts the milk price by 5% and raises costs by 10%.",
  ],
  [
    "lotacao-pastagem",
    "pasture-stocking-rate",
    "Pasture Stocking Rate Calculator",
    "Pasture area (ha);Animals;Average animal weight (kg);Reference weight per animal unit (kg)",
    "Head per hectare;Animal units;Animal units per hectare",
    "Divide livestock live weight by the selected reference weight, then divide those animal units by pasture area.",
  ],
  [
    "plantio-hectare",
    "planting-cost-per-hectare",
    "Planting Cost per Hectare Calculator",
    "Area (ha);Seeds for the field ($);Fertilizer and supplies ($);Machinery and labor ($)",
    "$Total planting cost;$Cost per hectare",
    "Add the selected planting expenses and divide by the planted area in hectares.",
  ],
  [
    "arrendamento-rural",
    "farm-lease-cost",
    "Farm Lease Cost Calculator",
    "Area (ha);Equivalent bags per hectare per harvest;Price per bag ($);Harvests",
    "$Per hectare per harvest;$Per harvest;$Total lease cost",
    "Convert the agreed number of bags to dollars at the price you enter, then multiply by area and number of harvests.",
  ],
  [
    "custo-silagem",
    "silage-cost",
    "Silage Cost Calculator",
    "Fresh mass (metric tons);Losses (%);Total costs ($)",
    "Usable mass (metric tons);$Cost per usable metric ton",
    "Subtract estimated losses from fresh mass, then divide total costs by usable mass.",
  ],
  [
    "equilibrio-rural",
    "farm-break-even",
    "Farm Break-Even Calculator",
    "Fixed costs ($);Unit sale price ($);Unit variable cost ($)",
    "$Contribution per unit;Minimum units;$Break-even revenue",
    "Subtract variable cost from price and divide fixed costs by the resulting contribution per unit.",
  ],
  [
    "agua-animais",
    "livestock-water-use",
    "Livestock Water Use Calculator",
    "Animals;Liters per head per day;Days",
    "Daily water use (L);Water use for the period (L);Volume (m³)",
    "Multiply the daily water estimate by the number of animals and days. This converts an existing estimate rather than prescribing water intake.",
  ],
  [
    "lucro-hectare",
    "profit-per-hectare",
    "Farm Profit per Hectare Calculator",
    "Area (ha);Total crop revenue ($);Total crop costs ($)",
    "$Revenue per hectare;$Profit for the period;$Profit per hectare;$Cost per hectare;$Profit per hectare with 5% less revenue and 10% higher costs",
    "Subtract costs from revenue and divide the resulting profit by area. The downside scenario assumes 5% lower revenue and 10% higher costs on the same land.",
  ],
  [
    "maquinas-agricolas",
    "farm-machinery-cost",
    "Farm Machinery Cost Calculator",
    "Purchase price ($);Resale value ($);Useful life (hours);Operating and maintenance cost per hour ($);Hours worked",
    "$Hourly depreciation;$Cost per hour;$Cost of the job",
    "Spread depreciation over expected useful hours and add operating and maintenance costs.",
  ],
  [
    "diesel-rural",
    "farm-diesel-cost",
    "Farm Diesel Cost Calculator",
    "Area (ha);Operating hours;Fuel use (L/hr);Diesel price ($/L)",
    "Fuel used (L);Fuel used per hectare (L/ha);$Total fuel cost;$Fuel cost per hectare",
    "Multiply operating hours by hourly fuel use and diesel price, then divide by area for the per-hectare costs.",
  ],
  [
    "transporte-producao",
    "crop-transport-cost",
    "Crop Transport Cost Calculator",
    "Production (metric tons);Capacity per trip (metric tons);Total distance per trip (km);Freight cost per kilometer ($);Extra costs per trip ($)",
    "Trips;$Total freight;$Freight per metric ton",
    "Round trips up to a whole number. Apply distance and extra charges to each trip.",
  ],
  [
    "energia-solar",
    "solar-payback",
    "Solar Payback Calculator",
    "Installation cost ($);Current monthly utility bill ($);Estimated remaining monthly bill ($);Annual maintenance ($)",
    "$Estimated annual savings;Simple payback (years)",
    "Annualize the bill savings, subtract maintenance, and divide installation cost by net annual savings.",
  ],
  [
    "custo-construcao",
    "construction-cost",
    "Construction Cost Calculator",
    "Area (m²);Construction cost per square meter ($);Costs outside the unit rate ($);Contingency (%)",
    "$Subtotal;$Contingency;$Total;$Total per square meter",
    "Multiply area by unit cost, add other expenses, then apply the contingency rate.",
  ],
  [
    "margem-lucro",
    "profit-margin",
    "Profit Margin Calculator",
    "Net revenue ($);Direct costs ($);Other expenses and taxes ($)",
    "$Profit;Profit margin (%)",
    "Subtract costs and expenses from net revenue and divide the resulting profit by revenue.",
  ],
  [
    "preco-venda",
    "selling-price",
    "Selling Price Calculator",
    "Allocated unit cost ($);Fees and taxes as a share of sales (%);Target profit margin (%)",
    "$Unit price;$Fees per sale;$Profit per unit",
    "Find the sale price that covers the unit cost after deducting a percentage for fees and the target margin.",
  ],
  [
    "mudanca-cidade",
    "moving-cost",
    "Moving Cost Calculator",
    "Movers and transport ($);Setup costs ($);Temporary housing ($);Contingency ($)",
    "$Total moving budget",
    "Add moving, setup, temporary housing, and contingency costs.",
  ],
  [
    "retorno-empresarial",
    "business-roi",
    "Business ROI Calculator",
    "Capital invested ($);Revenue for the period ($);Expenses for the period ($)",
    "$Profit;Return on investment (%)",
    "Subtract expenses from revenue and divide profit by capital invested.",
  ],
  [
    "depreciacao-linear",
    "straight-line-depreciation",
    "Straight-Line Depreciation Calculator",
    "Purchase cost ($);Residual value ($);Useful life in years",
    "$Annual depreciation;$Monthly depreciation",
    "Spread the difference between purchase cost and residual value evenly over the estimated useful life. Tax depreciation may follow different rules.",
  ],
  [
    "divisao-despesas",
    "split-expenses",
    "Split Expenses Calculator",
    "Group expense total ($);Participants",
    "$Base share;People who add one cent",
    "Divide the total in cents among participants and assign any leftover cents one per person.",
  ],
  [
    "custo-producao-unitario",
    "unit-production-cost",
    "Unit Production Cost Calculator",
    "Fixed batch cost ($);Variable batch cost ($);Usable units",
    "$Batch cost;$Cost per unit",
    "Add fixed and variable batch expenses and divide by usable units.",
  ],
  [
    "descontos-progressivos",
    "successive-discounts",
    "Successive Discounts Calculator",
    "Original price ($);First discount (%);Second discount (%)",
    "$Final price;Effective discount (%)",
    "Apply the second discount to the price remaining after the first discount.",
  ],
  [
    "duracao-estoque-racao",
    "feed-inventory",
    "Feed Inventory Calculator",
    "Bags available (fractions allowed);Weight per bag (kg);Animals;Daily consumption per animal (kg);Days until delivery",
    "Feed in stock (kg);Days covered;Shortfall before delivery (kg);Additional bags needed",
    "Convert bags to kilograms, compare available feed with daily consumption, and estimate any shortfall before delivery.",
  ],
  [
    "area-por-orcamento",
    "construction-area-budget",
    "Construction Area by Budget Calculator",
    "Available budget ($);Unit construction cost ($/m²);Costs outside the unit price ($);Contingency (%)",
    "Estimated area (m²);$Contingency;$Shortfall to cover extras and contingency",
    "Account for extras and contingency before dividing the remainder by the construction cost per square meter.",
  ],
];

export const localizedPortalTools = Object.fromEntries(
  translations.map(([original, route, title, inputs, outputs, method]) => {
    const source = portal.find(({ slug }) => slug === original);
    if (!source) throw new Error("Unknown calculator: " + original);
    const labels = inputs.split(";");
    const results = outputs.split(";");
    const example = Object.values(
      evaluate(
        source,
        source.fields.map(({ example }) => example),
      ),
    );
    if (
      labels.length !== source.fields.length ||
      results.length !== example.length ||
      source.fields.some(
        ({ options }) =>
          options && optionCopy[original]?.length !== options.length,
      )
    ) {
      throw new Error("Incomplete calculator localization: " + original);
    }
    return [
      route + "-calculator",
      {
        source,
        title,
        labels,
        results,
        method,
        example,
        options: optionCopy[original],
      },
    ];
  }),
);
