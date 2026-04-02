import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { TrendingUp, List } from 'lucide-react';

export const Navbar: React.FC = () => {
  const location = useLocation();

  return (
    <nav className="bg-white shadow-md border-b border-slate-200">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2">
              <TrendingUp className="h-8 w-8 text-primary-600" />
              <span className="text-xl font-bold text-secondary-900">Soroswap</span>
            </Link>
            
            <div className="hidden md:flex space-x-6">
              <Link
                to="/"
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
                  location.pathname === '/'
                    ? 'bg-primary-50 text-primary-600'
                    : 'text-secondary-600 hover:text-secondary-900 hover:bg-slate-50'
                }`}
              >
                <TrendingUp className="h-4 w-4" />
                <span>Swap</span>
              </Link>
              
              <Link
                to="/dexes"
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
                  location.pathname === '/dexes'
                    ? 'bg-primary-50 text-primary-600'
                    : 'text-secondary-600 hover:text-secondary-900 hover:bg-slate-50'
                }`}
              >
                <List className="h-4 w-4" />
                <span>DEXes</span>
              </Link>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button className="px-4 py-2 text-sm font-medium text-secondary-700 hover:text-secondary-900">
              Connect Wallet
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
