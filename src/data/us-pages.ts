export const usPages: Record<
  string,
  {
    title: string;
    description: string;
    sections: [string, string][];
    links?: [string, string][];
  }
> = {
  copyright: {
    title: "Copyright",
    description:
      "Read the Simula e Poupa guidelines for using and linking to original site material.",
    sections: [
      [
        "Site material",
        "© 2026 Simula e Poupa. Original text, visual materials, and spreadsheets are protected by copyright. Third-party material is subject to its respective license.",
      ],
      [
        "Links and reuse",
        "You may link to public pages. Contact the site about reproducing content or reusing original assets. Paid files are supplied under their applicable purchase terms.",
      ],
    ],
  },
  about: {
    title: "About Simula e Poupa",
    description:
      "Learn how our free calculators model savings, borrowing, and purchasing power.",
    sections: [
      [
        "What the site does",
        "Simula e Poupa publishes educational tools for making budgets and comparing financial scenarios. The U.S. calculators use dollars and explain the assumptions beside each result.",
      ],
      [
        "Publishing and funding",
        "Simula e Poupa publishes these tools and is responsible for their editorial content. Cited institutions provide reference data. They do not review our calculations. Calculators are free. Optional spreadsheet purchases use Kiwify, and labeled affiliate links may earn the site a commission.",
      ],
      [
        "How to use an estimate",
        "Try more than one scenario, check the inputs, and use the terms of an actual offer before making a decision. Report a calculation or wording issue through the contact page.",
      ],
    ],
  },
  contact: {
    title: "Contact Simula e Poupa",
    description:
      "Contact the site about calculator errors, feedback, or privacy questions.",
    sections: [
      [
        "Send feedback",
        "Include the page URL and a short explanation. To report a calculation problem, include sample inputs and the expected result using fictional numbers.",
      ],
      [
        "Protect your information",
        "Please keep passwords, account numbers, tax identifiers, and documents out of your message.",
      ],
    ],
  },
  privacy: {
    title: "Privacy Policy",
    description:
      "Read how the U.S. edition handles calculator inputs, language preferences, and contact messages.",
    sections: [
      [
        "Calculator inputs",
        "U.S. calculator inputs are processed in your browser. The calculators do not send inputs or results to a server.",
      ],
      [
        "Browser storage",
        "Language, favorites, saved scenarios and My Finances records can be stored in this browser. Anyone using the same browser profile may see them. Export a backup before clearing site data. If you choose to share a link with values, the recipient and your browser history may retain those values. The site may cache pages and static assets for offline use. Clear this site's browser data to reset local choices and cached files.",
      ],
      [
        "Hosting and email",
        "Hosting and delivery providers receive connection information needed to serve the site and protect it, such as your IP address. If you email us, your address and message are used to respond to your request.",
      ],
      [
        "Optional usage analytics",
        "When configured, Google Analytics loads only if you allow usage analytics in the privacy settings. It may use measurement cookies and receives the page path and referring origin when available. It measures actions such as completing a calculation, sharing a tool address, or opening a checkout. These events omit the values you enter and calculate. You can turn analytics off in the same settings.",
      ],
      [
        "Advertising and external links",
        "The homepage includes a Google AdSense publisher verification tag. It does not display ads or set advertising cookies. Opening a source, affiliate link or Kiwify checkout connects you to a separate provider with its own privacy policy.",
      ],
    ],
  },
  terms: {
    title: "Terms of Use",
    description:
      "Understand the assumptions, limitations, and educational scope of the U.S. calculators.",
    sections: [
      [
        "Educational use",
        "The calculators illustrate scenarios based on your inputs. They provide estimates and are not individualized investment, tax, legal, or lending advice.",
      ],
      [
        "Check contract terms",
        "Actual results may differ because of fees, taxes, rate changes, and lender rounding. Check current disclosures and the method stated on each calculator.",
      ],
      [
        "Questions and corrections",
        "Use the contact page to report an error. US calculators use dollars. For optional digital spreadsheets, check the product, currency, final price and delivery terms at Kiwify before paying. A calculator result is not a purchase or an offer.",
      ],
    ],
  },
  "monthly-budget-guide": {
    title: "How to Build a Monthly Budget",
    description:
      "Create a simple monthly budget with take-home income, essential spending, savings, and a cash buffer.",
    sections: [
      [
        "Start with take-home income",
        "Use what actually reaches your account after deductions. If it varies, build the first version around a conservative month and track changes separately.",
      ],
      [
        "Account for monthly and irregular expenses",
        "Write down housing, utilities, groceries, transportation, debt payments, and flexible purchases. Set aside part of each month for irregular bills. A $600 annual bill calls for $50 a month if it is due in a year.",
      ],
      [
        "Give the remaining dollars a purpose",
        "On $3,000 of monthly take-home pay, $2,300 in regular expenses and $150 in set-asides leave $550. You might split that between a specific goal and a buffer. Replace the example with your own figures and review after the next billing cycle.",
      ],
    ],
  },
  "emergency-fund-guide": {
    title: "How to Build an Emergency Fund",
    description:
      "Estimate an emergency savings target from essential bills, then turn it into a monthly savings goal.",
    sections: [
      [
        "Choose what your fund should cover",
        "Add the essentials you would still need to pay during an income interruption, such as rent, food, utilities, and minimum payments. Use the number of months that makes sense for your situation.",
      ],
      [
        "Set a first milestone",
        "If essential expenses are $1,800 a month, two months would cost $3,600. With $600 already saved, a 12-month timeline leaves $250 a month to contribute.",
      ],
      [
        "Keep emergency savings accessible",
        "Consider how quickly you can access the funds and what fees or restrictions apply. Review the amount when your bills, income, or household needs change.",
      ],
    ],
  },
  "annual-expenses-guide": {
    title: "How to Plan for Annual Expenses",
    description:
      "Build a bill calendar and calculate how much to set aside each month for annual expenses.",
    sections: [
      [
        "Build a bill calendar",
        "List irregular bills such as school supplies, insurance renewals, and applicable taxes. Record the estimated payment amount, due date, and existing savings. Update each estimate when you get the actual bill.",
      ],
      [
        "Calculate how much to set aside",
        "Subtract savings already set aside from the estimated bill and divide the remainder by the number of deposits you can make before it is due. Round up to the nearest cent. For a $735 renewal due in four months with $200 saved, set aside $133.75 each month. If only three deposits remain, set aside $178.34.",
      ],
      [
        "Check the monthly budget",
        "Add the set-asides for every upcoming bill and compare them with cash available after current expenses. When you pay a bill, reduce the reserved balance. Count the bill itself only once as spending.",
      ],
    ],
    links: [
      ["Open the bill calendar", "dashboard/"],
      ["Calculate a savings goal", "savings-calculator/"],
    ],
  },
  "construction-cost-guide": {
    title: "How to Estimate Construction Cost per Square Meter",
    description:
      "Compare local construction quotes on the same scope, then estimate total project cost and contingency.",
    sections: [
      [
        "Define the scope",
        "Write down the area, finish level, and services included. Compare quotes covering the same work and confirm who supplies materials. Fees, demolition, permits, site access, and connections can be quoted separately.",
      ],
      [
        "Calculate the total",
        "Multiply the planned area by the local unit price, add separately quoted costs, then estimate a contingency for uncertainty. For example, 100 m² at $1,500 per m², $10,000 in extras, and a 10% contingency give a total of $176,000.",
      ],
      [
        "Compare like for like",
        "Use the same list of quantities, materials, and services for all contractors. Ask for the missing items before comparing totals. The calculator uses the local rates you enter.",
      ],
    ],
    links: [
      ["Estimate construction costs", "construction-cost-calculator/"],
      [
        "Estimate area from your budget",
        "construction-area-budget-calculator/",
      ],
    ],
  },
  "first-budget-learning-path": {
    title: "Build Your First Budget",
    description:
      "Follow a short learning path to build a budget, plan irregular costs, and review the first month.",
    sections: [
      [
        "1. Record income and monthly expenses",
        "Start with take-home income. List the payments due each month and compare the total with the income you can rely on.",
      ],
      [
        "2. Plan for bills that arrive less often",
        "Add renewals and annual charges to a calendar. Divide the amounts still needed by the number of deposits you can make before they are due.",
      ],
      [
        "3. Review and adjust",
        "Check expenses that are still estimates. Plan the next month using confirmed amounts and revise entries when actual figures arrive.",
      ],
    ],
    links: [
      ["Read the monthly budget guide", "monthly-budget-guide/"],
      ["Plan for annual expenses", "annual-expenses-guide/"],
      ["Open the financial dashboard", "dashboard/"],
    ],
  },
  "budget-term": {
    title: "Personal Budget",
    description:
      "A plan for tracking money coming in, money going out, and expected expenses over a defined period.",
    sections: [
      [
        "Example",
        "A monthly budget tracks take-home pay, bills, and planned savings. Use the plan to compare what you expected with what actually happened.",
      ],
    ],
    links: [["Read the monthly budget guide", "monthly-budget-guide/"]],
  },
  "expense-term": {
    title: "Expense",
    description:
      "Money spent on a purchase, bill, or other commitment. In a cash budget, record the expense when the money leaves.",
    sections: [
      [
        "Example",
        "If your $80 utility bill for May is paid in June, a cash budget for June records the $80 payment.",
      ],
    ],
    links: [["Plan for annual expenses", "annual-expenses-guide/"]],
  },
  "income-term": {
    title: "Income",
    description:
      "Money received during a period, such as take-home pay or payment for work.",
    sections: [
      [
        "Example",
        "A $2,500 paycheck and a $300 freelance payment give you $2,800 in cash income that month.",
      ],
      [
        "Which income belongs in a cash budget?",
        "Start with the amount deposited after payroll deductions. If your employer splits a paycheck between two accounts, count each deposit once. Moving money between those accounts later does not increase your income.",
      ],
    ],
    links: [["Build your first budget", "first-budget-learning-path/"]],
  },
  "emergency-fund-term": {
    title: "Emergency Fund",
    description:
      "Money set aside for urgent, unexpected costs or essential expenses during a loss of income.",
    sections: [
      [
        "Example",
        "An emergency fund can help cover an urgent car repair or essential bills while your income is interrupted.",
      ],
      [
        "How much time would your savings cover?",
        "Divide accessible savings by essential monthly expenses. For example, $4,500 divided by $1,800 covers two and a half months. Recalculate after a rent change or a new insurance premium.",
      ],
    ],
    links: [["Read the emergency fund guide", "emergency-fund-guide/"]],
  },
  "budget-balance-term": {
    title: "Budget Balance",
    description: "The difference between income and expenses for a period.",
    sections: [
      [
        "Example",
        "With $2,800 in income and $2,500 in expenses, the balance is $300. When spending exceeds income, the balance is negative.",
      ],
      [
        "Why can a positive budget still leave a cash shortage?",
        "A monthly total hides payment dates. If rent of $1,200 is due on the first and you have $900 before payday, the gap is $300 even if the month ends with a surplus. Check the balance before each large bill.",
      ],
    ],
    links: [["Calculate a monthly budget", "monthly-budget-calculator/"]],
  },
};

export const englishEditorial = {
  guides: {
    title: "Guides",
    description:
      "Practical explanations for financial planning and using the calculators.",
    suffix: "-guide",
  },
  glossary: {
    title: "Financial Glossary",
    description: "Plain-language financial definitions and practical examples.",
    suffix: "-term",
  },
  "learning-paths": {
    title: "Learning paths",
    description: "Follow a sequence of readings and activities toward a goal.",
    suffix: "-learning-path",
  },
} as const;
