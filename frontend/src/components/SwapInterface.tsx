import React, { useState, useEffect } from 'react';
import { ArrowDownUp, Settings, AlertCircle } from 'lucide-react';

interface Token {
  symbol: string;
  name: string;
  balance: string;
  address: string;
}

interface SwapQuote {
  expectedOutput: string;
  route: string[];
  totalFee: string;
  priceImpact: string;
}

export const SwapInterface: React.FC = () => {
  const [fromToken, setFromToken] = useState<Token>({
    symbol: 'XLM',
    name: 'Stellar Lumens',
    balance: '1000.00',
    address: 'native'
  });
  
  const [toToken, setToToken] = useState<Token>({
    symbol: 'USDC',
    name: 'USD Coin',
    balance: '500.00',
    address: 'GD...'
  });
  
  const [fromAmount, setFromAmount] = useState<string>('');
  const [toAmount, setToAmount] = useState<string>('');
  const [quote, setQuote] = useState<SwapQuote | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [slippage, setSlippage] = useState<number>(0.5);

  const tokens: Token[] = [
    { symbol: 'XLM', name: 'Stellar Lumens', balance: '1000.00', address: 'native' },
    { symbol: 'USDC', name: 'USD Coin', balance: '500.00', address: 'GD...' },
    { symbol: 'ETH', name: 'Ethereum', balance: '2.5', address: 'GD...' },
    { symbol: 'BTC', name: 'Bitcoin', balance: '0.1', address: 'GD...' },
  ];

  useEffect(() => {
    if (fromAmount && parseFloat(fromAmount) > 0) {
      fetchQuote();
    } else {
      setToAmount('');
      setQuote(null);
    }
  }, [fromAmount, fromToken, toToken]);

  const fetchQuote = async () => {
    setIsLoading(true);
    try {
      // Simulate API call to backend
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const amount = parseFloat(fromAmount);
      const estimatedOutput = amount * 0.95; // Simple simulation
      const fee = amount * 0.003; // 0.3% fee
      const priceImpact = ((amount * 0.05) / amount) * 100; // 5% impact
      
      setToAmount(estimatedOutput.toFixed(6));
      setQuote({
        expectedOutput: estimatedOutput.toFixed(6),
        route: ['Stellar DEX', 'Soroswap DEX'],
        totalFee: fee.toFixed(6),
        priceImpact: priceImpact.toFixed(2)
      });
    } catch (error) {
      console.error('Failed to fetch quote:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSwap = () => {
    if (!fromAmount || parseFloat(fromAmount) <= 0) return;
    
    // Simulate swap execution
    alert(`Swapping ${fromAmount} ${fromToken.symbol} for ${toAmount} ${toToken.symbol}`);
  };

  const switchTokens = () => {
    setFromToken(toToken);
    setToToken(fromToken);
    setFromAmount(toAmount);
    setToAmount(fromAmount);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-secondary-900 mb-2">
          Soroswap Finance
        </h1>
        <p className="text-secondary-600">
          DEX Aggregator for optimal trading on Stellar
        </p>
      </div>

      <div className="swap-card">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-secondary-900">Swap</h2>
          <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
            <Settings className="h-5 w-5 text-secondary-600" />
          </button>
        </div>

        <div className="space-y-4">
          {/* From Token */}
          <div className="relative">
            <div className="flex items-center space-x-3">
              <input
                type="number"
                value={fromAmount}
                onChange={(e) => setFromAmount(e.target.value)}
                placeholder="0.00"
                className="token-input text-2xl font-semibold"
              />
              <select
                value={fromToken.symbol}
                onChange={(e) => setFromToken(tokens.find(t => t.symbol === e.target.value) || fromToken)}
                className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {tokens.map(token => (
                  <option key={token.symbol} value={token.symbol}>
                    {token.symbol}
                  </option>
                ))}
              </select>
            </div>
            <div className="mt-2 text-sm text-secondary-600">
              Balance: {fromToken.balance} {fromToken.symbol}
            </div>
          </div>

          {/* Switch Button */}
          <div className="flex justify-center">
            <button
              onClick={switchTokens}
              className="p-3 bg-primary-100 rounded-full hover:bg-primary-200 transition-colors"
            >
              <ArrowDownUp className="h-5 w-5 text-primary-600" />
            </button>
          </div>

          {/* To Token */}
          <div className="relative">
            <div className="flex items-center space-x-3">
              <input
                type="number"
                value={toAmount}
                readOnly
                placeholder="0.00"
                className="token-input text-2xl font-semibold bg-slate-100"
              />
              <select
                value={toToken.symbol}
                onChange={(e) => setToToken(tokens.find(t => t.symbol === e.target.value) || toToken)}
                className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {tokens.map(token => (
                  <option key={token.symbol} value={token.symbol}>
                    {token.symbol}
                  </option>
                ))}
              </select>
            </div>
            <div className="mt-2 text-sm text-secondary-600">
              Balance: {toToken.balance} {toToken.symbol}
            </div>
          </div>

          {/* Quote Details */}
          {quote && (
            <div className="bg-slate-50 rounded-xl p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-secondary-600">Route:</span>
                <span className="text-secondary-900">{quote.route.join(' → ')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-secondary-600">Fee:</span>
                <span className="text-secondary-900">{quote.totalFee} {fromToken.symbol}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-secondary-600">Price Impact:</span>
                <span className={`${
                  parseFloat(quote.priceImpact) > 5 ? 'text-red-600' : 'text-secondary-900'
                }`}>
                  {quote.priceImpact}%
                </span>
              </div>
            </div>
          )}

          {/* Slippage Warning */}
          {quote && parseFloat(quote.priceImpact) > 5 && (
            <div className="flex items-center space-x-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <AlertCircle className="h-4 w-4 text-yellow-600" />
              <span className="text-sm text-yellow-800">
                High price impact detected. Consider reducing your trade size.
              </span>
            </div>
          )}

          {/* Swap Button */}
          <button
            onClick={handleSwap}
            disabled={!fromAmount || parseFloat(fromAmount) <= 0 || isLoading}
            className="swap-button"
          >
            {isLoading ? 'Getting Quote...' : 'Swap'}
          </button>
        </div>
      </div>

      <div className="mt-6 text-center text-sm text-secondary-600">
        <p>Aggregating liquidity across multiple Stellar DEXes for best rates</p>
      </div>
    </div>
  );
};
