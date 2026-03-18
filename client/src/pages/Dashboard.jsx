import React, { useEffect } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { useLoanStore } from '../store/useLoanStore';
import { Link } from 'react-router-dom';
import DebtSummaryCard from '../components/dashboard/DebtSummaryCard';
import { Plus, ArrowRight } from 'lucide-react';

const Dashboard = () => {
  const user = useAuthStore((state) => state.user);
  const { loans, fetchLoans, isLoading } = useLoanStore();

  useEffect(() => {
    fetchLoans();
  }, [fetchLoans]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto h-full pb-10">
      
      {/* Header section with sleek typography */}
      <div className="mb-8">
        <h1 className="text-3xl font-display font-semibold mb-2">Financial Overview</h1>
        <p className="text-gray-400 text-sm font-medium">Here's a breakdown of your current debt status and monthly obligations.</p>
      </div>

      {/* Main Grid structure inspired by CreditLynx */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Left Column (Main Metrics) - span 8 cols */}
        <div className="col-span-1 md:col-span-8 flex flex-col gap-6">
          {/* Summary Card replaces standard block */}
          <DebtSummaryCard />

          {/* Interactive Chart Placeholder Glass Container */}
          <div className="glass-panel p-6 flex-1 min-h-[300px] flex flex-col">
             <div className="flex justify-between items-center mb-6">
               <h3 className="font-display font-medium text-lg">Balance Over Time</h3>
               <div className="flex gap-2">
                 <button className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 hover:bg-white/10 font-medium transition-colors">3M</button>
                 <button className="px-3 py-1 text-xs rounded-full bg-brand-pink/20 text-brand-pink border border-brand-pink/20 font-medium transition-colors">6M</button>
                 <button className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 hover:bg-white/10 font-medium transition-colors">1Y</button>
               </div>
             </div>
             
             {/* Chart empty state / graphic placeholder */}
             <div className="flex-1 w-full flex items-center justify-center border-t border-dashed border-white/10 relative mt-4">
                 <p className="text-gray-500 font-medium">Interactive Line Chart Generation Pending</p>
                 {/* Fake Chart Lines for aesthetic simulation */}
                 <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-brand-pink/10 to-transparent right-0 w-full blur-md"></div>
             </div>
          </div>
        </div>

        {/* Right Column (Lists/Actions) - span 4 cols */}
        <div className="col-span-1 md:col-span-4 flex flex-col gap-6">
          
          {/* Credit & Loans List Card */}
          <div className="glass-panel p-6 flex flex-col h-full min-h-[400px]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display font-medium text-lg text-white">Your Loans</h3>
              <Link to="/add-loan" className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-brand-pink transition-colors">
                 <Plus className="w-5 h-5" />
              </Link>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 space-y-3">
              {isLoading ? (
                <p className="text-sm text-gray-400">Loading loans...</p>
              ) : loans.length === 0 ? (
                <div className="text-center py-10 bg-black/20 rounded-2xl border border-white/5 mt-4">
                  <p className="text-gray-400 text-sm mb-4 font-medium">You haven't added any active loans.</p>
                  <Link to="/add-loan" className="btn-primary text-sm py-2 px-4 shadow-none mx-auto w-max">
                    Add First Loan
                  </Link>
                </div>
              ) : (
                loans.map((loan) => (
                  <div key={loan.id} className="group p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer flex items-center justify-between">
                    <div>
                      <p className="font-medium text-white mb-1 group-hover:text-brand-pink transition-colors">{loan.lenderName}</p>
                      <p className="text-xs text-gray-400 font-medium">{loan.type || 'Personal Loan'} • {Number(loan.interestRateAnnual)}% INR</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold font-display tracking-tight text-white group-hover:text-brand-pink transition-colors">
                        ₹ {Number(loan.principalOutstanding).toLocaleString()}
                      </p>
                      <p className="text-xs text-brand-green font-medium">+ Updated</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Quick Action Link */}
            {loans.length > 0 && (
              <Link to="/debt-map" className="w-full mt-4 flex items-center justify-center gap-2 py-3 rounded-xl border border-white/10 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all group">
                View Debt Map Strategy
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
