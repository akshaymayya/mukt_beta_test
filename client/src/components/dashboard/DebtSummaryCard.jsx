import { Link } from 'react-router-dom';
import { useLoanStore } from '../../store/useLoanStore';
import { formatCurrency } from '../../utils/formatCurrency';
import { Wallet, TrendingDown, ArrowUpRight } from 'lucide-react';
import Decimal from 'decimal.js';

const DebtSummaryCard = () => {
  const { loans } = useLoanStore();

  const totalDebt = loans.reduce(
    (acc, loan) => acc.plus(new Decimal(loan.principalOutstanding)),
    new Decimal(0)
  );
  
  const totalMonthlyEmi = loans.reduce(
    (acc, loan) => acc.plus(new Decimal(loan.emiAmount)),
    new Decimal(0)
  );

  return (
    <div className="glass-panel p-8 relative overflow-hidden group">
      {/* Decorative Gradient Blob Top Right */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-pink/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 mix-blend-screen transition-transform duration-700 group-hover:scale-110"></div>
      
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
        
        {/* Total Debt Section */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-xl bg-brand-pink/20 text-brand-pink">
              <Wallet className="w-5 h-5" />
            </div>
            <h2 className="text-gray-300 font-medium tracking-wide text-sm uppercase">Total Outstanding Debt</h2>
          </div>
          
          <div className="mt-4 flex items-baseline gap-3">
            <p className="text-5xl md:text-6xl font-display font-bold text-white tracking-tight">
              {formatCurrency(totalDebt.toNumber())}
            </p>
          </div>
          
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-green/10 border border-brand-green/20 text-brand-green text-sm font-medium">
            <TrendingDown className="w-4 h-4" />
            <span>On track with Payoff Plan</span>
          </div>
        </div>

        {/* Vertical Divider */}
        <div className="hidden md:block w-px h-24 bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>
        <div className="md:hidden h-px w-full bg-gradient-to-r from-white/20 via-white/10 to-transparent my-2"></div>

        {/* Monthly EMI Section */}
        <div className="flex-1 md:pl-8">
          <h3 className="text-gray-400 font-medium text-sm mb-2">Monthly Obligations (EMI)</h3>
          <p className="text-3xl font-display font-semibold text-white">
            {formatCurrency(totalMonthlyEmi.toNumber())}
          </p>
          
          <div className="mt-6 flex items-center justify-between border border-white/10 bg-black/20 rounded-2xl p-4">
             <div>
               <p className="text-xs text-gray-400 font-medium mb-1">Next Payment</p>
               <p className="text-sm text-white font-medium">Oct 28, 2026</p>
             </div>
             <Link to="/payments" className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-white">
               <ArrowUpRight className="w-5 h-5" />
             </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DebtSummaryCard;
