import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';
import { formatCurrency } from '../utils/formatCurrency';
import { TrendingDown, ArrowRight, Zap, Target, Clock } from 'lucide-react';

const PayoffPlanner = () => {
  const [strategy, setStrategy] = useState('AVALANCHE');
  const [extraPayment, setExtraPayment] = useState(0);
  const [plan, setPlan] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPlan = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/v1/loans/planner`,
        { strategy, extraPayment: Number(extraPayment) },
        {
          headers: {
            Authorization: `Bearer ${useAuthStore.getState().token}`,
          },
        }
      );
      setPlan(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to calculate payoff plan');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPlan();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [strategy]); // Re-fetch automatically when strategy changes

  const handleCalculate = (e) => {
    e.preventDefault();
    fetchPlan();
  };

  return (
    <div className="max-w-7xl mx-auto h-full space-y-8 pb-10">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-display font-bold text-white mb-2 tracking-tight">Payoff Planner</h1>
        <p className="text-gray-400 text-sm font-medium">Compare strategies and find the fastest path to becoming debt-free.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Controls */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <form onSubmit={handleCalculate} className="glass-panel p-6 border border-white/5 space-y-6">
            
            {/* Strategy Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3 hover:text-white transition-colors">
                Select Strategy
              </label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStrategy('AVALANCHE')}
                  className={`flex-1 flex flex-col items-center justify-center p-4 rounded-xl border transition-all ${
                    strategy === 'AVALANCHE' 
                      ? 'bg-brand-blue/20 border-brand-blue text-white' 
                      : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                  }`}
                >
                  <TrendingDown className="w-5 h-5 mb-2" />
                  <span className="font-semibold text-sm">Avalanche</span>
                  <span className="text-[10px] opacity-70 mt-1">High Interest First</span>
                </button>
                
                <button
                  type="button"
                  onClick={() => setStrategy('SNOWBALL')}
                  className={`flex-1 flex flex-col items-center justify-center p-4 rounded-xl border transition-all ${
                    strategy === 'SNOWBALL' 
                      ? 'bg-brand-pink/20 border-brand-pink text-white' 
                      : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                  }`}
                >
                  <Target className="w-5 h-5 mb-2" />
                  <span className="font-semibold text-sm">Snowball</span>
                  <span className="text-[10px] opacity-70 mt-1">Lowest Balance First</span>
                </button>
              </div>
            </div>

            {/* Extra Payment Input */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Extra Monthly Payment (₹)
              </label>
              <input
                type="number"
                value={extraPayment}
                onChange={(e) => setExtraPayment(e.target.value)}
                min="0"
                className="block w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-blue/50 transition-all font-medium"
                placeholder="e.g. 5000"
              />
              <p className="text-xs text-gray-400 mt-2">See how much time and interest extra payments save you.</p>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary py-3 rounded-xl flex justify-center items-center gap-2"
            >
              {isLoading ? 'Calculating...' : 'Recalculate Plan'}
            </button>
          </form>

          {error && <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm font-medium">{error}</div>}
        </div>

        {/* Right Column: Results */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Top Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-panel p-6 border border-white/5 bg-gradient-to-br from-white/5 to-transparent relative overflow-hidden group">
               <div className="absolute -right-10 -top-10 w-32 h-32 bg-brand-green/20 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-500"></div>
               <div className="flex justify-between items-start mb-4 relative z-10">
                 <p className="text-gray-400 font-medium text-sm">Time to Debt-Free</p>
                 <div className="p-2 bg-brand-green/10 text-brand-green rounded-lg"><Clock className="w-4 h-4" /></div>
               </div>
               <p className="text-4xl font-display font-bold text-white relative z-10">
                 {plan ? `${Math.floor(plan.totalMonths / 12)}y ${plan.totalMonths % 12}m` : '-'}
               </p>
               {plan && <p className="text-xs text-brand-green mt-2 font-medium relative z-10">({plan.totalMonths} total months)</p>}
            </div>

            <div className="glass-panel p-6 border border-white/5 bg-gradient-to-br from-white/5 to-transparent relative overflow-hidden group">
               <div className="absolute -right-10 -top-10 w-32 h-32 bg-brand-pink/20 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-500"></div>
               <div className="flex justify-between items-start mb-4 relative z-10">
                 <p className="text-gray-400 font-medium text-sm">Total Interest Paid</p>
                 <div className="p-2 bg-brand-pink/10 text-brand-pink rounded-lg"><Zap className="w-4 h-4" /></div>
               </div>
               <p className="text-4xl font-display font-bold text-white relative z-10">
                 {plan ? formatCurrency(plan.totalInterestPaid) : '-'}
               </p>
            </div>
          </div>

          {/* Timeline List */}
          <div className="glass-panel p-6 border border-white/5 flex-1">
             <h3 className="font-display font-medium text-lg text-white mb-6">Payoff Timeline</h3>
             
             {isLoading || !plan ? (
               <div className="flex items-center justify-center h-48 animate-pulse text-gray-500 font-medium">Crunching the numbers...</div>
             ) : (
               <div className="space-y-4">
                 {plan.timeline.map((loan, index) => (
                   <div key={loan.id} className="p-4 rounded-xl bg-white/5 border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                     <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold text-gray-300">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-semibold text-white">{loan.name}</p>
                          <p className="text-xs text-gray-400 font-medium mt-0.5">Paid off in {loan.monthsToPayoff} months</p>
                        </div>
                     </div>
                     <div className="text-right">
                        <p className="text-sm font-medium text-red-400">-{formatCurrency(loan.totalInterestPaid)} interest</p>
                     </div>
                   </div>
                 ))}
               </div>
             )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default PayoffPlanner;
