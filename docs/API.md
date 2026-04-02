# Soroswap Finance API Documentation

This document describes the REST API endpoints for the Soroswap Finance DEX Aggregator backend.

## Base URL

```
Development: http://localhost:3001
Production: https://api.soroswap.finance
```

## Authentication

Currently, the API does not require authentication for public endpoints. Future versions may include API keys for rate limiting and access control.

## Rate Limiting

- 100 requests per 15 minutes per IP address
- Rate limit headers included in responses

## Response Format

All responses follow this structure:

```json
{
  "success": true,
  "data": { ... },
  "error": "Error message (if success: false)",
  "timestamp": "2023-12-01T12:00:00Z"
}
```

## Endpoints

### Health Check

#### GET /health

Check API health status.

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2023-12-01T12:00:00Z",
  "service": "Soroswap Backend API",
  "version": "1.0.0"
}
```

---

## Swap Endpoints

### POST /api/swap/quote

Get a swap quote without executing the transaction.

**Request Body:**
```json
{
  "tokenIn": "XLM",
  "tokenOut": "USDC",
  "amountIn": "100.0000000",
  "minAmountOut": "94.0000000",
  "slippageTolerance": 0.5,
  "deadline": 1701427200,
  "userAddress": "GD..."
}
```

**Parameters:**
- `tokenIn` (string, required): Input token symbol
- `tokenOut` (string, required): Output token symbol  
- `amountIn` (string, required): Amount to swap (7 decimal places)
- `minAmountOut` (string, required): Minimum output amount
- `slippageTolerance` (number, optional): Slippage tolerance percentage (default: 0.5)
- `deadline` (number, required): Unix timestamp for transaction deadline
- `userAddress` (string, required): User's Stellar address

**Response:**
```json
{
  "success": true,
  "quote": {
    "tokenIn": "XLM",
    "tokenOut": "USDC",
    "amountIn": "100.0000000",
    "expectedOutput": "95.5000000",
    "minAmountOut": "94.9725000",
    "route": ["Stellar DEX"],
    "totalFee": "0.3000000",
    "priceImpact": "0.52",
    "dexUsed": "Stellar DEX",
    "allQuotes": [
      {
        "dex": "Stellar DEX",
        "expectedOutput": "95.5000000",
        "fee": "0.3000000",
        "priceImpact": "0.52"
      }
    ]
  }
}
```

### POST /api/swap/execute

Execute a swap transaction.

**Request Body:** Same as `/quote` endpoint.

**Response:**
```json
{
  "success": true,
  "transaction": {
    "id": "tx_1701427200_abc123def",
    "status": "pending",
    "hash": "pending",
    "createdAt": "2023-12-01T12:00:00Z",
    "details": {
      "tokenIn": "XLM",
      "tokenOut": "USDC",
      "amountIn": "100.0000000",
      "expectedOutput": "95.5000000",
      "route": ["Stellar DEX"],
      "fee": "0.3000000"
    }
  },
  "message": "Swap transaction submitted successfully"
}
```

### GET /api/swap/transaction/:txId

Get the status of a swap transaction.

**Parameters:**
- `txId` (string, required): Transaction ID

**Response:**
```json
{
  "success": true,
  "transaction": {
    "id": "tx_1701427200_abc123def",
    "status": "completed",
    "hash": "stellar_tx_abc123def456789",
    "createdAt": "2023-12-01T12:00:00Z",
    "completedAt": "2023-12-01T12:00:05Z",
    "details": {
      "tokenIn": "XLM",
      "tokenOut": "USDC",
      "amountIn": "100.0000000",
      "amountOut": "95.5000000",
      "fee": "0.3000000"
    }
  }
}
```

---

## DEX Endpoints

### GET /api/dex

Get all supported DEXes.

**Query Parameters:**
- `active` (boolean, optional): Filter by active status

**Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": "stellar-dex",
      "name": "Stellar DEX",
      "contractAddress": "GD5...",
      "feeRate": "0.3%",
      "totalLiquidity": "$125.5M",
      "volume24h": "$8.2M",
      "users": 15420,
      "isActive": true,
      "description": "The native Stellar decentralized exchange...",
      "website": "https://stellar.expert",
      "supportedTokens": ["XLM", "USDC", "ETH", "BTC"],
      "createdAt": "2015-01-01T00:00:00Z"
    }
  ]
}
```

### GET /api/dex/:id

Get a specific DEX by ID.

**Response:** Single DEX object (same format as list endpoint)

### GET /api/dex/stats/overview

Get aggregated DEX statistics.

**Response:**
```json
{
  "success": true,
  "data": {
    "totalDexes": 3,
    "totalLiquidity": "$193.6M",
    "totalVolume24h": "$12.8M",
    "totalUsers": 29400,
    "averageFeeRate": "0.32%",
    "lastUpdated": "2023-12-01T12:00:00Z"
  }
}
```

### GET /api/dex/:id/pools

Get liquidity pools for a specific DEX.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "stellar-dex-xlm-usdc",
      "token1": "XLM",
      "token2": "USDC",
      "reserve1": "50000000",
      "reserve2": "47500000",
      "apr": "8.5",
      "volume24h": "2100000",
      "feeRate": "0.3%"
    }
  ]
}
```

### GET /api/dex/:id/history

Get historical data for a DEX.

**Query Parameters:**
- `period` (string, optional): Time period (1d, 7d, 30d) - default: 7d

**Response:**
```json
{
  "success": true,
  "data": {
    "period": "7d",
    "data": [
      {
        "date": "2023-11-24",
        "volume": 8200000,
        "liquidity": 125500000,
        "transactions": 342
      }
    ]
  }
}
```

---

## Token Endpoints

### GET /api/tokens

Get all supported tokens.

**Query Parameters:**
- `active` (boolean, optional): Filter by active status
- `search` (string, optional): Search by symbol or name

**Response:**
```json
{
  "success": true,
  "count": 6,
  "data": [
    {
      "id": "xlm",
      "symbol": "XLM",
      "name": "Stellar Lumens",
      "contractAddress": "native",
      "decimals": 7,
      "totalSupply": "50000000000",
      "price": "$0.09",
      "marketCap": "$4750M",
      "volume24h": "$125M",
      "change24h": "+2.50%",
      "logo": "https://assets.coingecko.com/coins/images/100/large/stellar-symbol.png",
      "isActive": true,
      "description": "Native asset of the Stellar network..."
    }
  ]
}
```

### GET /api/tokens/:id

Get a specific token by ID or symbol.

**Response:** Single token object (same format as list endpoint)

### GET /api/tokens/:id/price

Get current price for a token.

**Response:**
```json
{
  "success": true,
  "data": {
    "symbol": "XLM",
    "price": 0.095,
    "formattedPrice": "$0.095000",
    "change24h": 2.5,
    "formattedChange": "+2.50%",
    "timestamp": "2023-12-01T12:00:00Z"
  }
}
```

### GET /api/tokens/pairs/list

Get all available trading pairs.

**Response:**
```json
{
  "success": true,
  "count": 15,
  "data": [
    {
      "id": "XLM-USDC",
      "baseToken": "XLM",
      "quoteToken": "USDC",
      "baseAddress": "native",
      "quoteAddress": "GA5...",
      "liquidity": "$2.45M",
      "volume24h": "$850K",
      "apr": "8.5%"
    }
  ]
}
```

### GET /api/tokens/pairs/:pairId

Get specific trading pair information.

**Parameters:**
- `pairId` (string, required): Pair ID in format "BASE-QUOTE" (e.g., "XLM-USDC")

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "XLM-USDC",
    "baseToken": { ... },
    "quoteToken": { ... },
    "reserveBase": 50000000,
    "reserveQuote": 47500000,
    "liquidity": "$2.45M",
    "volume24h": "$850K",
    "apr": "8.5%",
    "feeRate": "0.3%",
    "price": "0.095000",
    "priceChange24h": "+2.50%"
  }
}
```

### GET /api/tokens/stats/overview

Get token market statistics.

**Response:**
```json
{
  "success": true,
  "data": {
    "totalTokens": 6,
    "totalMarketCap": "$31.8B",
    "totalVolume24h": "$1.4B",
    "gainers": 4,
    "losers": 2,
    "topGainer": {
      "symbol": "BTC",
      "change24h": 3.8
    },
    "topLoser": {
      "symbol": "ETH", 
      "change24h": -1.2
    },
    "lastUpdated": "2023-12-01T12:00:00Z"
  }
}
```

---

## Error Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Success |
| 400 | Bad Request - Invalid parameters |
| 404 | Not Found - Resource doesn't exist |
| 429 | Too Many Requests - Rate limit exceeded |
| 500 | Internal Server Error |

## Error Response Format

```json
{
  "success": false,
  "error": "Validation Error",
  "message": "Invalid amount format",
  "timestamp": "2023-12-01T12:00:00Z"
}
```

## SDK Examples

### JavaScript

```javascript
// Get swap quote
const quote = await fetch('https://api.soroswap.finance/api/swap/quote', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    tokenIn: 'XLM',
    tokenOut: 'USDC',
    amountIn: '100.0000000',
    minAmountOut: '94.0000000',
    deadline: Math.floor(Date.now() / 1000) + 300,
    userAddress: 'GD...'
  })
}).then(res => res.json());

// Execute swap
const swap = await fetch('https://api.soroswap.finance/api/swap/execute', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(swapParams)
}).then(res => res.json());
```

### Python

```python
import requests

# Get swap quote
quote_response = requests.post(
    'https://api.soroswap.finance/api/swap/quote',
    json={
        'tokenIn': 'XLM',
        'tokenOut': 'USDC', 
        'amountIn': '100.0000000',
        'minAmountOut': '94.0000000',
        'deadline': int(time.time()) + 300,
        'userAddress': 'GD...'
    }
)
quote = quote_response.json()

# Execute swap
swap_response = requests.post(
    'https://api.soroswap.finance/api/swap/execute',
    json=swap_params
)
swap = swap_response.json()
```

## WebSocket (Future)

Real-time price updates and transaction status will be available via WebSocket in future versions.

```javascript
const ws = new WebSocket('wss://api.soroswap.finance/ws');

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  // Handle real-time updates
};
```
