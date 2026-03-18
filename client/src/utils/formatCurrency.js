/**
 * Single currency formatter used everywhere in the application.
 * Never format currency inline in JSX.
 */
export const formatCurrency = (amount, locale = 'en-IN') => {
  if (amount === undefined || amount === null) return '';
  
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};
