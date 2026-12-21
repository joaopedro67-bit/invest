export const usPages: Record<
  string,
  { title: string; description: string; sections: [string, string][] }
> = {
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
        "Language choices are saved in local storage on this device when available. The site may cache pages and static assets for offline use. Clear this site's browser data to reset local choices and cached files.",
      ],
      [
        "Hosting and email",
        "Hosting and delivery providers receive connection information needed to serve the site and protect it, such as your IP address. If you email us, your address and message are used to respond to your request.",
      ],
      [
        "Advertising and external links",
        "The English edition includes the site's publisher verification where configured. The English calculators do not load an advertising script. External services apply their own privacy policies.",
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
        "Use the contact page to report an error. The English edition uses U.S. dollars. Products sold through the Brazilian store have the terms shown at the Brazilian checkout.",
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
};
