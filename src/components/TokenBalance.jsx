import React from 'react';
import { Coins } from 'lucide-react';

const TokenBalance = ({ balance, variant = 'compact' }) => {
  if (variant === 'detailed') {
    return (
      <div className="card">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
              <Coins className="w-6 h-6 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold text-text">{balance}</div>
              <div className="text-sm text-text-muted">$zara balance</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-2 bg-surface px-3 py-2 rounded-lg border border-border">
      <Coins className="w-4 h-4 text-primary" />
      <span className="font-semibold text-text">{balance}</span>
      <span className="text-xs text-text-muted">$zara</span>
    </div>
  );
};

export default TokenBalance;