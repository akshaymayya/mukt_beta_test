import Decimal from 'decimal.js';

/**
 * All debt math uses decimal.js to prevent floating point errors.
 */

export const calculateReducingBalanceInterest = (principal, annualInterestRate, monthsRemaining) => {
  const p = new Decimal(principal);
  const r = new Decimal(annualInterestRate).dividedBy(12).dividedBy(100);
  const n = new Decimal(monthsRemaining);
  
  if (r.isZero()) return p;

  const onePlusRToN = r.plus(1).pow(n);
  const numerator = p.times(onePlusRToN);
  const denominator = onePlusRToN.minus(1);
  const result = numerator.dividedBy(denominator).times(n);
  
  return result;
};

export const calculateTotalInterestPayable = (emiAmount, monthsRemaining, principalOutstanding) => {
  const emi = new Decimal(emiAmount);
  const months = new Decimal(monthsRemaining);
  const principal = new Decimal(principalOutstanding);
  
  return emi.times(months).minus(principal);
};
