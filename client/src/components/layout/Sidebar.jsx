import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PieChart, TrendingUp, CreditCard, Settings, LogOut, X } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

const Sidebar = ({ isOpen, onClose }) => {
  const logout = useAuthStore((state) => state.logout);

  const navItems = [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Debt Map', path: '/debt-map', icon: PieChart },
    { name: 'Payoff Planner', path: '/payoff', icon: TrendingUp },
    { name: 'Payments', path: '/payments', icon: CreditCard },
  ];

  return (
    <aside 
      className={`fixed inset-y-0 left-0 z-40 w-64 h-full flex flex-col justify-between p-6 glass-panel md:glass-none md:bg-transparent md:border-none md:shadow-none md:relative md:translate-x-0 transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } md:flex`}
    >
      {/* Brand & Mobile Close */}
      <div className="flex items-center justify-between px-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center">
            <img src="/mukt_logo.PNG" alt="Mukt Logo" className="w-full h-full object-cover" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-white">Mukt Beta</span>
        </div>
        <button className="md:hidden text-gray-400 hover:text-white" onClick={onClose}>
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300 font-medium ${
                isActive
                  ? 'bg-white/10 text-white shadow-[0_0_15px_rgba(255,255,255,0.05)]'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="space-y-2 pt-8 border-t border-borderLight/50">
        <button className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-300 font-medium">
          <Settings className="w-5 h-5" />
          Settings
        </button>
        <button
          onClick={logout}
          className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-brand-pink/80 hover:text-brand-pink hover:bg-brand-pink/10 transition-all duration-300 font-medium"
        >
          <LogOut className="w-5 h-5" />
          Log Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
