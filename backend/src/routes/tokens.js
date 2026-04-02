const express = require('express');
const router = express.Router();

// Mock token data (in production, this would come from Stellar network)
const tokens = [
  {
    id: 'xlm',
    symbol: 'XLM',
    name: 'Stellar Lumens',
    contractAddress: 'native',
    decimals: 7,
    totalSupply: '50000000000',
    price: 0.095,
    marketCap: 4750000000,
    volume24h: 125000000,
    change24h: 2.5,
    logo: 'https://assets.coingecko.com/coins/images/100/large/stellar-symbol.png',
    isActive: true,
    description: 'Native asset of the Stellar network, used for paying fees and as a bridge currency.'
  },
  {
    id: 'usdc',
    symbol: 'USDC',
    name: 'USD Coin',
    contractAddress: 'GA5ZSEJYB37JRC5AVCIA5MOP4RHTM335X2KGX3IHOJAPP5RE34K4M6J7',
    decimals: 7,
    totalSupply: '1000000000',
    price: 1.00,
    marketCap: 1000000000,
    volume24h: 45000000,
    change24h: 0.1,
    logo: 'https://assets.coingecko.com/coins/images/6319/large/USD_Coin_icon.png',
    isActive: true,
    description: 'Fully collateralized US dollar stablecoin issued by Circle.'
  },
  {
    id: 'eth',
    symbol: 'ETH',
    name: 'Ethereum',
    contractAddress: 'GBDEVU6PYJTHJFGCKMDRJ2P7BOUFHIJO5EN2AR2ED3X2TVOG657T4V6M',
    decimals: 7,
    totalSupply: '10000000',
    price: 1800.50,
    marketCap: 18005000000,
    volume24h: 850000000,
    change24h: -1.2,
    logo: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png',
    isActive: true,
    description: 'Ethereum token on the Stellar network via wrapped representation.'
  },
  {
    id: 'btc',
    symbol: 'BTC',
    name: 'Bitcoin',
    contractAddress: 'GBDIL5RNSNQBXD5KRQD5GNVNEF2XG2BGGL3QGR4V6H5D2M7YGHQ4F5HR',
    decimals: 7,
    totalSupply: '500000',
    price: 28000.00,
    marketCap: 14000000000,
    volume24h: 1200000000,
    change24h: 3.8,
    logo: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png',
    isActive: true,
    description: 'Bitcoin token on the Stellar network via wrapped representation.'
  },
  {
    id: 'usdt',
    symbol: 'USDT',
    name: 'Tether',
    contractAddress: 'GDOTNB7L6QSH33UYF2HRQZ66I5JFXIJ2O2T2J5A2U5K3F6Q7Y8Q9R0S1',
    decimals: 7,
    totalSupply: '500000000',
    price: 1.00,
    marketCap: 500000000,
    volume24h: 35000000,
    change24h: -0.05,
    logo: 'https://assets.coingecko.com/coins/images/325/large/Tether.png',
    isActive: true,
    description: 'USDT stablecoin issued by Tether on the Stellar network.'
  },
  {
    id: 'dai',
    symbol: 'DAI',
    name: 'Dai Stablecoin',
    contractAddress: 'GB3K4PL6RYT6Z7J8K9J0R7N8M9Q0W1E2R3T4Y5U6I7O8P9A0S1D2F3G4H5J6K7',
    decimals: 7,
    totalSupply: '200000000',
    price: 1.00,
    marketCap: 200000000,
    volume24h: 15000000,
    change24h: 0.2,
    logo: 'https://assets.coingecko.com/coins/images/9956/large/multi-collateral-dai.png',
    isActive: true,
    description: 'Decentralized stablecoin collateralized by multiple crypto assets.'
  }
];

// Get all tokens
router.get('/', (req, res) => {
  const { active, search } = req.query;
  
  let filteredTokens = tokens;
  
  if (active === 'true') {
    filteredTokens = filteredTokens.filter(token => token.isActive);
  }
  
  if (search) {
    const searchTerm = search.toLowerCase();
    filteredTokens = filteredTokens.filter(token => 
      token.symbol.toLowerCase().includes(searchTerm) ||
      token.name.toLowerCase().includes(searchTerm)
    );
  }

  res.json({
    success: true,
    count: filteredTokens.length,
    data: filteredTokens.map(token => ({
      ...token,
      price: `$${token.price.toFixed(2)}`,
      marketCap: `$${(token.marketCap / 1000000).toFixed(0)}M`,
      volume24h: `$${(token.volume24h / 1000000).toFixed(0)}M`,
      change24h: `${token.change24h > 0 ? '+' : ''}${token.change24h.toFixed(2)}%`
    }))
  });
});

// Get specific token
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const token = tokens.find(t => t.id === id || t.symbol.toLowerCase() === id.toLowerCase());
  
  if (!token) {
    return res.status(404).json({
      success: false,
      error: 'Token not found',
      message: `Token with id '${id}' was not found`
    });
  }

  res.json({
    success: true,
    data: {
      ...token,
      price: `$${token.price.toFixed(2)}`,
      marketCap: `$${(token.marketCap / 1000000).toFixed(0)}M`,
      volume24h: `$${(token.volume24h / 1000000).toFixed(0)}M`,
      change24h: `${token.change24h > 0 ? '+' : ''}${token.change24h.toFixed(2)}%`
    }
  });
});

// Get token price
router.get('/:id/price', (req, res) => {
  const { id } = req.params;
  const token = tokens.find(t => t.id === id || t.symbol.toLowerCase() === id.toLowerCase());
  
  if (!token) {
    return res.status(404).json({
      success: false,
      error: 'Token not found',
      message: `Token with id '${id}' was not found`
    });
  }

  res.json({
    success: true,
    data: {
      symbol: token.symbol,
      price: token.price,
      formattedPrice: `$${token.price.toFixed(6)}`,
      change24h: token.change24h,
      formattedChange: `${token.change24h > 0 ? '+' : ''}${token.change24h.toFixed(2)}%`,
      timestamp: new Date().toISOString()
    }
  });
});

// Get token pairs
router.get('/pairs/list', (req, res) => {
  // Generate common trading pairs
  const baseTokens = tokens.filter(t => t.isActive && ['XLM', 'USDC', 'USDT'].includes(t.symbol));
  const quoteTokens = tokens.filter(t => t.isActive);
  
  const pairs = [];
  
  baseTokens.forEach(base => {
    quoteTokens.forEach(quote => {
      if (base.id !== quote.id) {
        pairs.push({
          id: `${base.symbol}-${quote.symbol}`,
          baseToken: base.symbol,
          quoteToken: quote.symbol,
          baseAddress: base.contractAddress,
          quoteAddress: quote.contractAddress,
          liquidity: Math.random() * 1000000 + 100000,
          volume24h: Math.random() * 500000 + 50000,
          apr: Math.random() * 20 + 1
        });
      }
    });
  });

  // Sort by liquidity
  pairs.sort((a, b) => b.liquidity - a.liquidity);

  res.json({
    success: true,
    count: pairs.length,
    data: pairs.slice(0, 50).map(pair => ({
      ...pair,
      liquidity: `$${(pair.liquidity / 1000000).toFixed(2)}M`,
      volume24h: `$${(pair.volume24h / 1000000).toFixed(2)}M`,
      apr: `${pair.apr.toFixed(2)}%`
    }))
  });
});

// Get specific pair info
router.get('/pairs/:pairId', (req, res) => {
  const { pairId } = req.params;
  const [baseSymbol, quoteSymbol] = pairId.toUpperCase().split('-');
  
  const baseToken = tokens.find(t => t.symbol === baseSymbol);
  const quoteToken = tokens.find(t => t.symbol === quoteSymbol);
  
  if (!baseToken || !quoteToken) {
    return res.status(404).json({
      success: false,
      error: 'Pair not found',
      message: `Trading pair '${pairId}' was not found`
    });
  }

  // Mock pair data
  const pairData = {
    id: pairId,
    baseToken: baseToken,
    quoteToken: quoteToken,
    reserveBase: Math.random() * 10000000 + 1000000,
    reserveQuote: Math.random() * 10000000 + 1000000,
    liquidity: Math.random() * 5000000 + 500000,
    volume24h: Math.random() * 2000000 + 200000,
    apr: Math.random() * 15 + 2,
    feeRate: 0.3,
    price: baseToken.price / quoteToken.price,
    priceChange24h: (Math.random() - 0.5) * 10
  };

  res.json({
    success: true,
    data: {
      ...pairData,
      liquidity: `$${(pairData.liquidity / 1000000).toFixed(2)}M`,
      volume24h: `$${(pairData.volume24h / 1000000).toFixed(2)}M`,
      apr: `${pairData.apr.toFixed(2)}%`,
      feeRate: `${pairData.feeRate}%`,
      price: pairData.price.toFixed(6),
      priceChange24h: `${pairData.priceChange24h > 0 ? '+' : ''}${pairData.priceChange24h.toFixed(2)}%`
    }
  });
});

// Get token statistics
router.get('/stats/overview', (req, res) => {
  const activeTokens = tokens.filter(t => t.isActive);
  const totalMarketCap = activeTokens.reduce((sum, token) => sum + token.marketCap, 0);
  const totalVolume24h = activeTokens.reduce((sum, token) => sum + token.volume24h, 0);
  const positiveChanges = activeTokens.filter(t => t.change24h > 0).length;
  const negativeChanges = activeTokens.filter(t => t.change24h < 0).length;

  res.json({
    success: true,
    data: {
      totalTokens: activeTokens.length,
      totalMarketCap: `$${(totalMarketCap / 1000000000).toFixed(2)}B`,
      totalVolume24h: `$${(totalVolume24h / 1000000).toFixed(0)}M`,
      gainers: positiveChanges,
      losers: negativeChanges,
      topGainer: activeTokens.reduce((max, token) => 
        token.change24h > max.change24h ? token : max
      ),
      topLoser: activeTokens.reduce((min, token) => 
        token.change24h < min.change24h ? token : min
      ),
      lastUpdated: new Date().toISOString()
    }
  });
});

module.exports = router;
