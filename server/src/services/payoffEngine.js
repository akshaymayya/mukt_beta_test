import Decimal from 'decimal.js';

// Amortization Loop Logic
const calculateAmortization = (loans, extraPayment, strategy) => {
  let currentLoans = loans.map(l => ({
    id: l.id,
    name: l.lenderName,
    balance: new Decimal(l.principalOutstanding),
    rate: new Decimal(l.interestRateAnnual).dividedBy(100).dividedBy(12), // Monthly rate
    minPayment: new Decimal(l.emiAmount),
    totalInterestPaid: new Decimal(0),
    monthsToPayoff: 0,
    isPaidOff: false
  }));

  let totalMonths = 0;
  let totalInterest = new Decimal(0);
  let globalExtra = new Decimal(extraPayment || 0);
  
  const MAX_MONTHS = 1200; // 100 years max loop to prevent infinite hangs

  while (currentLoans.some(l => !l.isPaidOff) && totalMonths < MAX_MONTHS) {
    totalMonths++;
    let availableExtra = globalExtra;

    // 1. Sort current loans based on strategy to determine who gets extra payments
    if (strategy === 'SNOWBALL') {
      currentLoans.sort((a, b) => a.balance.minus(b.balance).toNumber());
    } else {
      // Avalanche: highest interest rate first
      currentLoans.sort((a, b) => b.rate.minus(a.rate).toNumber());
    }

    // 2. Apply minimum payments and calculate interest for all active loans
    for (let loan of currentLoans) {
      if (loan.isPaidOff) continue;

      const monthlyInterest = loan.balance.times(loan.rate);
      loan.totalInterestPaid = loan.totalInterestPaid.plus(monthlyInterest);
      totalInterest = totalInterest.plus(monthlyInterest);

      // Add interest to balance
      loan.balance = loan.balance.plus(monthlyInterest);

      if (loan.balance.lessThanOrEqualTo(loan.minPayment)) {
        // Loan pays off this month just from minimum payment!
        availableExtra = availableExtra.plus(loan.minPayment.minus(loan.balance)); // Snowball effect: freed up minimum payment becomes extra
        loan.balance = new Decimal(0);
        loan.isPaidOff = true;
        loan.monthsToPayoff = totalMonths;
      } else {
        loan.balance = loan.balance.minus(loan.minPayment);
      }
    }

    // 3. Apply any available extra payments to the highest priority active loan
    for (let loan of currentLoans) {
      if (loan.isPaidOff || availableExtra.lessThanOrEqualTo(0)) continue;

      if (loan.balance.lessThanOrEqualTo(availableExtra)) {
        availableExtra = availableExtra.minus(loan.balance); // Remainder cascades to next loan
        availableExtra = availableExtra.plus(loan.minPayment); // Free up min payment for next month
        loan.balance = new Decimal(0);
        loan.isPaidOff = true;
        loan.monthsToPayoff = totalMonths;
      } else {
        loan.balance = loan.balance.minus(availableExtra);
        availableExtra = new Decimal(0);
      }
    }
  }

  // Format response for frontend
  const timeline = currentLoans.map(l => ({
    id: l.id,
    name: l.name,
    monthsToPayoff: l.monthsToPayoff,
    totalInterestPaid: l.totalInterestPaid.toNumber()
  })).sort((a, b) => a.monthsToPayoff - b.monthsToPayoff);

  return {
    totalMonths,
    totalInterestPaid: totalInterest.toNumber(),
    timeline
  };
};

export const calculatePayoffPlan = (loans, extraPayment, strategy = 'AVALANCHE') => {
  // Deep clone to prevent mutating original incoming data just in case
  const clone = JSON.parse(JSON.stringify(loans));
  return calculateAmortization(clone, extraPayment, strategy);
};
