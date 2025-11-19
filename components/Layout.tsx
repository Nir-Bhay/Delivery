import React from 'react';
import { useAuth, useCart } from '../App';
import { Role } from '../types';

type View = 'LOGIN' | 'RESTAURANTS' | 'CART' | 'ORDERS' | 'SETTINGS';

interface LayoutProps {
  children: React.ReactNode;
  currentView: View;
  setView: (view: View) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentView, setView }) => {
  const { user, logout } = useAuth();
  const { cart } = useCart();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center cursor-pointer" onClick={() => setView('RESTAURANTS')}>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
                S.H.I.E.L.D. Eats
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-4">
              <NavLink active={currentView === 'RESTAURANTS'} onClick={() => setView('RESTAURANTS')}>
                Restaurants
              </NavLink>
              <NavLink active={currentView === 'ORDERS'} onClick={() => setView('ORDERS')}>
                Orders
              </NavLink>
              <NavLink active={currentView === 'SETTINGS'} onClick={() => setView('SETTINGS')}>
                Settings
              </NavLink>
            </div>

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setView('CART')}
                className="relative p-2 rounded-full hover:bg-slate-800 transition"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {cart.length > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-500 rounded-full">
                    {cart.length}
                  </span>
                )}
              </button>
              
              <div className="flex items-center gap-2 pl-4 border-l border-slate-700">
                <img src={user?.avatar} alt="avatar" className="w-8 h-8 rounded-full border border-slate-500" />
                <div className="hidden sm:block text-xs">
                  <p className="font-semibold text-white">{user?.name}</p>
                  <p className={`font-mono uppercase ${getRoleColor(user?.role)}`}>{user?.role}</p>
                </div>
              </div>

              <button 
                onClick={logout}
                className="text-slate-400 hover:text-white text-sm font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Sub-Nav */}
        <div className="md:hidden bg-slate-800 flex justify-around py-2 text-xs font-medium">
             <button className={currentView === 'RESTAURANTS' ? 'text-blue-400' : 'text-slate-400'} onClick={() => setView('RESTAURANTS')}>Menu</button>
             <button className={currentView === 'ORDERS' ? 'text-blue-400' : 'text-slate-400'} onClick={() => setView('ORDERS')}>History</button>
             <button className={currentView === 'SETTINGS' ? 'text-blue-400' : 'text-slate-400'} onClick={() => setView('SETTINGS')}>Settings</button>
        </div>
      </nav>

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
};

interface NavLinkProps {
  active: boolean;
  children?: React.ReactNode;
  onClick: () => void;
}

const NavLink = ({ active, children, onClick }: NavLinkProps) => (
  <button
    onClick={onClick}
    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      active 
        ? 'bg-slate-800 text-white' 
        : 'text-slate-300 hover:bg-slate-700 hover:text-white'
    }`}
  >
    {children}
  </button>
);

const getRoleColor = (role?: Role) => {
  switch (role) {
    case Role.ADMIN: return 'text-red-400';
    case Role.MANAGER: return 'text-blue-400';
    case Role.MEMBER: return 'text-green-400';
    default: return 'text-gray-400';
  }
};