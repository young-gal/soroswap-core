import React, { useState, useEffect } from 'react';
import { ExternalLink, TrendingUp, Users, DollarSign } from 'lucide-react';

interface DexInfo {
  id: string;
  name: string;
  contractAddress: string;
  feeRate: number;
  totalLiquidity: string;
  volume24h: string;
  users: number;
  isActive: boolean;
  description: string;
}

export const DexList: React.FC = () => {
  const [dexes, setDexes] = useState<DexInfo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching DEX data
    const fetchDexes = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setDexes([
        {
          id: '1',
          name: 'Stellar DEX',
          contractAddress: 'GD...',
          feeRate: 0.3,
          totalLiquidity: '$125.5M',
          volume24h: '$8.2M',
          users: 15420,
          isActive: true,
          description: 'The native Stellar decentralized exchange with the deepest liquidity.'
        },
        {
          id: '2',
          name: 'Soroswap DEX',
          contractAddress: 'GB...',
          feeRate: 0.25,
          totalLiquidity: '$45.3M',
          volume24h: '$3.1M',
          users: 8750,
          isActive: true,
          description: 'Advanced AMM protocol with concentrated liquidity positions.'
        },
        {
          id: '3',
          name: 'StellarSwap',
          contractAddress: 'GC...',
          feeRate: 0.4,
          totalLiquidity: '$22.8M',
          volume24h: '$1.5M',
          users: 5230,
          isActive: true,
          description: 'User-friendly DEX with simple interface and low barriers to entry.'
        },
        {
          id: '4',
          name: 'LumenSwap',
          contractAddress: 'GA...',
          feeRate: 0.35,
          totalLiquidity: '$18.2M',
          volume24h: '$980K',
          users: 3150,
          isActive: false,
          description: 'Specialized DEX focusing on stablecoin swaps and yield farming.'
        }
      ]);
      setLoading(false);
    };

    fetchDexes();
  }, []);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-secondary-600">Loading DEX information...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary-900 mb-2">
          Supported DEXes
        </h1>
        <p className="text-secondary-600">
          We aggregate liquidity from multiple Stellar DEXes to provide you with the best trading rates.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {dexes.map((dex) => (
          <div key={dex.id} className="dex-card">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-1">
                  {dex.name}
                </h3>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    dex.isActive 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {dex.isActive ? 'Active' : 'Inactive'}
                  </span>
                  <span className="text-sm text-secondary-600">
                    {dex.feeRate}% fee
                  </span>
                </div>
              </div>
              <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                <ExternalLink className="h-4 w-4 text-secondary-600" />
              </button>
            </div>

            <p className="text-secondary-600 text-sm mb-4">
              {dex.description}
            </p>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1 text-primary-600 mb-1">
                  <DollarSign className="h-4 w-4" />
                  <span className="text-sm font-medium">Liquidity</span>
                </div>
                <div className="text-lg font-semibold text-secondary-900">
                  {dex.totalLiquidity}
                </div>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1 text-primary-600 mb-1">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-sm font-medium">24h Volume</span>
                </div>
                <div className="text-lg font-semibold text-secondary-900">
                  {dex.volume24h}
                </div>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1 text-primary-600 mb-1">
                  <Users className="h-4 w-4" />
                  <span className="text-sm font-medium">Users</span>
                </div>
                <div className="text-lg font-semibold text-secondary-900">
                  {dex.users.toLocaleString()}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-secondary-500 mb-1">Contract Address</p>
                  <p className="text-sm font-mono text-secondary-700">
                    {dex.contractAddress}
                  </p>
                </div>
                {dex.isActive && (
                  <button className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors">
                    Trade Now
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-blue-50 border border-blue-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">
          How DEX Aggregation Works
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-semibold">
              1
            </div>
            <h4 className="font-medium text-blue-900 mb-1">Route Discovery</h4>
            <p className="text-sm text-blue-700">
              We analyze multiple DEXes to find the optimal trading paths
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-semibold">
              2
            </div>
            <h4 className="font-medium text-blue-900 mb-1">Split Orders</h4>
            <p className="text-sm text-blue-700">
              Large trades are split across multiple venues to minimize slippage
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-semibold">
              3
            </div>
            <h4 className="font-medium text-blue-900 mb-1">Execute</h4>
            <p className="text-sm text-blue-700">
              Atomic execution ensures all trades complete or none at all
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
