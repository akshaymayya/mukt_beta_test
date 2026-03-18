import React, { useEffect } from 'react';
import { useLoanStore } from '../store/useLoanStore';
import { formatCurrency } from '../utils/formatCurrency';
import DebtDonutChart from '../components/debt/DebtDonutChart';
import Decimal from 'decimal.js';
import { ArrowLeft, Target, TrendingDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const COLORS = ['#FF4C8B', '#00D8FF', '#31E885', '#9B51E0', '#FFB020', '#FF3737'];

const DebtMap = () => {
  const { loans, fetchLoans, isLoading } = useLoanStore();

  useEffect(() => {
    fetchLoans();
  }, [fetchLoans]);

  const totalDebt = loans.reduce(
    (acc, loan) => acc.plus(new Decimal(loan.principalOutstanding)),
    new Decimal(0)
  ).toNumber();

  return (
    <div className="max-w-7xl mx-auto h-full space-y-8 pb-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-2 tracking-tight">Debt Map Strategy</h1>
          <p className="text-gray-400 text-sm font-medium">Visualize your portfolio and identify optimal payoff targets.</p>
        </div>
        <Link to="/payoff-planner" className="btn-primary py-2.5 px-6 shadow-none flex items-center gap-2">
          <Target className="w-4 h-4" />
          Generate Payoff Plan
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Chart Section */}
        <div className="lg:col-span-5 glass-panel p-8 flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="absolute -top-32 -left-32 w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl mix-blend-screen"></div>
          
          <h2 className="text-lg font-medium text-white mb-6 self-start relative z-10 w-full flex justify-between">
            Portfolio Distribution
            <span className="text-xs px-3 py-1 bg-white/5 rounded-full text-brand-blue border border-white/10">{loans.length} Active Loans</span>
          </h2>
          
          <div className="w-full relative z-10">
            {isLoading ? (
               <div className="h-72 flex items-center justify-center text-gray-400 font-medium animate-pulse">Loading Map...</div>
            ) : (
               <DebtDonutChart loans={loans} />
            )}
          </div>
        </div>

        {/* Breakdown List Section */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <h2 className="text-lg font-medium text-white mb-2 px-1">Detailed Breakdown</h2>
          
          {isLoading ? (
            <div className="glass-panel p-6 animate-pulse bg-white/5 h-32"></div>
          ) : loans.length === 0 ? (
            <div className="glass-panel p-10 text-center">
               <p className="text-gray-400 mb-4 font-medium">No active loans found to map.</p>
               <Link to="/add-loan" className="text-brand-pink font-medium hover:text-white transition-colors">Add your first loan &rarr;</Link>
            </div>
          ) : (
            <div className="space-y-4">
              {loans.map((loan, index) => {
                const percentage = totalDebt > 0 
                  ? ((Number(loan.principalOutstanding) / totalDebt) * 100).toFixed(1) 
                  : 0;
                
                const color = COLORS[index % COLORS.length];

                return (
                  <div key={loan.id} className="glass-panel p-5 border border-white/5 hover:bg-white/5 transition-colors group relative overflow-hidden">
                    {/* Tiny color indicator line on left */}
                    <div className="absolute left-0 top-0 bottom-0 w-1 opacity-50 transition-opacity group-hover:opacity-100" style={{ backgroundColor: color }}></div>
                    
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1 pl-3">
                        <p className="font-semibold text-white text-lg tracking-tight group-hover:text-[color:var(--hover-color)] transition-colors" style={{ '--hover-color': color }}>{loan.lenderName}</p>
                        <div className="flex items-center gap-4 mt-1.5 opacity-80">
                          <span className="text-xs text-brand-pink font-medium flex items-center gap-1">
                             <TrendingDown className="w-3 h-3" /> {Number(loan.interestRateAnnual).toFixed(1)}% APR
                          </span>
                          <span className="text-xs text-gray-400 font-medium">₹ {Number(loan.emiAmount).toLocaleString()} /mo</span>
                        </div>
                      </div>
                      
                      <div className="text-right border-t md:border-t-0 border-white/10 md:border-l md:pl-6 pt-4 md:pt-0">
                        <p className="text-xl font-display font-bold text-white tracking-tight">
                          {formatCurrency(Number(loan.principalOutstanding))}
                        </p>
                        <p className="text-xs font-medium mt-1" style={{ color: color }}>
                          {percentage}% of Total
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
};

export default DebtMap;
