const express = require('express');
const router = express.Router();

// Mock DEX data (in production, this would come from database or blockchain)
const dexes = [
  {
    id: 'stellar-dex',
    name: 'Stellar DEX',
    contractAddress: 'GD5D2APHWZJ6J7VY5ZJ6J7VY5ZJ6J7VY5ZJ6J7VY5ZJ6J7VY5ZJ6J7VY5ZJ6J7VY',
    feeRate: 0.3,
    totalLiquidity: 125500000,
    volume24h: 8200000,
    users: 15420,
    isActive: true,
    description: 'The native Stellar decentralized exchange with the deepest liquidity.',
    website: 'https://stellar.expert',
    supportedTokens: ['XLM', 'USDC', 'ETH', 'BTC', 'LTC', 'DOGE'],
    createdAt: '2015-01-01T00:00:00Z'
  },
  {
    id: 'soroswap-dex',
    name: 'Soroswap DEX',
    contractAddress: 'GB7B7B7B7B7B7B7B7B7B7B7B7B7B7B7B7B7B7B7B7B7B7B7B7B7B7B7B7B7B',
    feeRate: 0.25,
    totalLiquidity: 45300000,
    volume24h: 3100000,
    users: 8750,
    isActive: true,
    description: 'Advanced AMM protocol with concentrated liquidity positions.',
    website: 'https://soroswap.finance',
    supportedTokens: ['XLM', 'USDC', 'USDT', 'DAI', 'WBTC', 'WETH'],
    createdAt: '2022-06-01T00:00:00Z'
  },
  {
    id: 'stellar-swap',
    name: 'StellarSwap',
    contractAddress: 'GC2C2C2C2C2C2C2C2C2C2C2C2C2C2C2C2C2C2C2C2C2C2C2C2C2C2C2C2C2C2',
    feeRate: 0.4,
    totalLiquidity: 22800000,
    volume24h: 1500000,
    users: 5230,
    isActive: true,
    description: 'User-friendly DEX with simple interface and low barriers to entry.',
    website: 'https://stellarswap.io',
    supportedTokens: ['XLM', 'USDC', 'ETH', 'BAT', 'MOBI'],
    createdAt: '2021-03-15T00:00:00Z'
  },
  {
    id: 'lumen-swap',
    name: 'LumenSwap',
    contractAddress: 'GA3A3A3A3A3A3A3A3A3A3A3A3A3A3A3A3A3A3A3A3A3A3A3A3A3A3A3A3A3A3',
    feeRate: 0.35,
    totalLiquidity: 18200000,
    volume24h: 980000,
    users: 3150,
    isActive: false,
    description: 'Specialized DEX focusing on stablecoin swaps and yield farming.',
    website: 'https://lumenswap.io',
    supportedTokens: ['XLM', 'USDC', 'USDT', 'DAI', 'FRAX'],
    createdAt: '2021-09-10T00:00:00Z'
  }
];

// Get all DEXes
router.get('/', (req, res) => {
  const { active } = req.query;
  
  let filteredDexes = dexes;
  if (active === 'true') {
    filteredDexes = dexes.filter(dex => dex.isActive);
  }

  res.json({
    success: true,
    count: filteredDexes.length,
    data: filteredDexes.map(dex => ({
      ...dex,
      totalLiquidity: `$${(dex.totalLiquidity / 1000000).toFixed(1)}M`,
      volume24h: `$${(dex.volume24h / 1000000).toFixed(1)}M`,
      feeRate: `${dex.feeRate}%`
    }))
  });
});

// Get specific DEX
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const dex = dexes.find(d => d.id === id);
  
  if (!dex) {
    return res.status(404).json({
      success: false,
      error: 'DEX not found',
      message: `DEX with id '${id}' was not found`
    });
  }

  res.json({
    success: true,
    data: {
      ...dex,
      totalLiquidity: `$${(dex.totalLiquidity / 1000000).toFixed(1)}M`,
      volume24h: `$${(dex.volume24h / 1000000).toFixed(1)}M`,
      feeRate: `${dex.feeRate}%`
    }
  });
});

// Get DEX statistics
router.get('/stats/overview', (req, res) => {
  const activeDexes = dexes.filter(dex => dex.isActive);
  const totalLiquidity = activeDexes.reduce((sum, dex) => sum + dex.totalLiquidity, 0);
  const totalVolume24h = activeDexes.reduce((sum, dex) => sum + dex.volume24h, 0);
  const totalUsers = activeDexes.reduce((sum, dex) => sum + dex.users, 0);
  const avgFeeRate = activeDexes.reduce((sum, dex) => sum + dex.feeRate, 0) / activeDexes.length;

  res.json({
    success: true,
    data: {
      totalDexes: activeDexes.length,
      totalLiquidity: `$${(totalLiquidity / 1000000).toFixed(1)}M`,
      totalVolume24h: `$${(totalVolume24h / 1000000).toFixed(1)}M`,
      totalUsers,
      averageFeeRate: `${avgFeeRate.toFixed(2)}%`,
      lastUpdated: new Date().toISOString()
    }
  });
});

// Get DEX liquidity pools
router.get('/:id/pools', (req, res) => {
  const { id } = req.params;
  const dex = dexes.find(d => d.id === id);
  
  if (!dex) {
    return res.status(404).json({
      success: false,
      error: 'DEX not found',
      message: `DEX with id '${id}' was not found`
    });
  }

  // Mock pool data (in production, this would query actual DEX contracts)
  const mockPools = [
    {
      id: `${id}-xlm-usdc`,
      token1: 'XLM',
      token2: 'USDC',
      reserve1: '50000000',
      reserve2: '47500000',
      apr: '8.5',
      volume24h: '2100000',
      feeRate: `${dex.feeRate}%`
    },
    {
      id: `${id}-xlm-eth`,
      token1: 'XLM',
      token2: 'ETH',
      reserve1: '30000000',
      reserve2: '4500',
      apr: '12.3',
      volume24h: '1500000',
      feeRate: `${dex.feeRate}%`
    },
    {
      id: `${id}-usdc-usdt`,
      token1: 'USDC',
      token2: 'USDT',
      reserve1: '20000000',
      reserve2: '19950000',
      apr: '3.2',
      volume24h: '800000',
      feeRate: `${dex.feeRate}%`
    }
  ];

  res.json({
    success: true,
    data: mockPools
  });
});

// Get DEX historical data
router.get('/:id/history', (req, res) => {
  const { id } = req.params;
  const { period = '7d' } = req.query;
  
  const dex = dexes.find(d => d.id === id);
  if (!dex) {
    return res.status(404).json({
      success: false,
      error: 'DEX not found',
      message: `DEX with id '${id}' was not found`
    });
  }

  // Generate mock historical data
  const generateHistoricalData = (days) => {
    const data = [];
    const now = Date.now();
    
    for (let i = days; i >= 0; i--) {
      const date = new Date(now - (i * 24 * 60 * 60 * 1000));
      const volume = dex.volume24h * (0.8 + Math.random() * 0.4);
      const liquidity = dex.totalLiquidity * (0.95 + Math.random() * 0.1);
      
      data.push({
        date: date.toISOString().split('T')[0],
        volume: Math.round(volume),
        liquidity: Math.round(liquidity),
        transactions: Math.round(100 + Math.random() * 500)
      });
    }
    
    return data;
  };

  const days = period === '1d' ? 1 : period === '7d' ? 7 : period === '30d' ? 30 : 7;
  const historicalData = generateHistoricalData(days);

  res.json({
    success: true,
    data: {
      period,
      data: historicalData
    }
  });
});

module.exports = router;
