import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { BookOpen, Users, User, Home } from 'lucide-react';
import TokenBalance from './TokenBalance';

const Header = ({ currentView, setCurrentView, user }) => {
  const navItems = [
    { id: 'marketplace', label: 'Courses', icon: BookOpen },
    { id: 'feed', label: 'Feed', icon: Users },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <header className="bg-surface border-b border-border sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold text-primary">ZaraLearn</span>
            </div>
            
            <nav className="hidden md:flex space-x-6">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentView(item.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      currentView === item.id
                        ? 'text-primary bg-primary/10'
                        : 'text-text-muted hover:text-text hover:bg-surface-hover'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
          
          <div className="flex items-center space-x-4">
            <TokenBalance balance={user.zaraBalance} />
            <ConnectButton />
          </div>
        </div>
        
        {/* Mobile Navigation */}
        <div className="md:hidden border-t border-border">
          <div className="flex justify-around py-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                  className={`flex flex-col items-center space-y-1 px-3 py-2 text-xs ${
                    currentView === item.id
                      ? 'text-primary'
                      : 'text-text-muted'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;