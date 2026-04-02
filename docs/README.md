# Soroswap Finance Documentation

Welcome to the Soroswap Finance documentation. Soroswap is a decentralized exchange (DEX) aggregator built on the Stellar network that finds the best trading routes across multiple DEXes to provide users with optimal prices and minimal slippage.

## 📚 Documentation Index

### Getting Started
- [Overview](#overview)
- [Architecture](#architecture)
- [Quick Start](#quick-start)

### Development
- [Smart Contracts](./CONTRACTS.md)
- [Backend API](./API.md)
- [Frontend Guide](./FRONTEND.md)

### Deployment
- [Deployment Guide](./DEPLOYMENT.md)
- [Environment Setup](./ENVIRONMENT.md)

### Reference
- [API Reference](./API.md)
- [Contract Interface](./CONTRACTS.md)
- [Security Considerations](./SECURITY.md)

## Overview

Soroswap Finance aggregates liquidity from multiple Stellar DEXes to provide users with:

- **Best Price Discovery**: Automatically finds the optimal trading routes
- **Low Slippage**: Minimizes price impact through intelligent order splitting  
- **Multi-DEX Support**: Integrates with major Stellar DEXes
- **User-Friendly Interface**: Modern web interface for seamless trading
- **Stellar Native**: Built on Soroban for deep Stellar ecosystem integration

## Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend API   │    │  Smart Contract │
│   (React)       │◄──►│   (Node.js)     │◄──►│   (Soroban)     │
│                 │    │                 │    │                 │
│ • Swap UI       │    │ • Price Discovery│    │ • DEX Logic     │
│ • Token Lists   │    │ • Route Finding  │    │ • Fee Calculation│
│ • Wallet Conn   │    │ • Transaction Mgmt│    │ • Slippage Prot │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Stellar       │    │   External      │    │   Stellar DEXes  │
│   Network       │    │   APIs          │    │                 │
│                 │    │                 │    │ • Stellar DEX   │
│ • Transactions  │    │ • Price Feeds   │    │ • Soroswap DEX  │
│ • Ledger State  │    │ • Market Data   │    │ • StellarSwap   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Components

#### Smart Contracts (Soroban)
- **Aggregator Contract**: Core DEX aggregation logic
- **Router Contract**: Handles multi-hop routing
- **Fee Manager**: Calculates and distributes fees

#### Backend API (Node.js)
- **Price Discovery**: Aggregates prices from multiple sources
- **Route Optimization**: Finds optimal trading paths
- **Transaction Management**: Handles swap execution
- **Data Analytics**: Provides market insights

#### Frontend (React)
- **Swap Interface**: User-friendly trading interface
- **Token Management**: Token lists and balances
- **Wallet Integration**: Connects to Stellar wallets
- **Real-time Updates**: Live price and transaction updates

## Quick Start

### Prerequisites
- Node.js 16+
- Rust 1.70+
- Soroban CLI
- Stellar account with testnet XLM

### 1. Clone Repository
```bash
git clone <repository-url>
cd Soroswap-Finance
```

### 2. Deploy Smart Contracts
```bash
cd contracts
cargo build --target wasm32-unknown-unknown --release
soroban contract deploy --wasm target/wasm32-unknown-unknown/release/soroswap_contracts.wasm --source YOUR_SECRET_KEY --network testnet
```

### 3. Start Backend
```bash
cd backend
npm install
cp .env.example .env
npm start
```

### 4. Start Frontend
```bash
cd frontend
npm install
npm start
```

### 5. Access Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- API Docs: http://localhost:3001/health

## Key Features

### DEX Aggregation
- **Multi-DEX Support**: Integrates with Stellar DEX, Soroswap DEX, StellarSwap, and more
- **Smart Routing**: Automatically finds the best execution paths
- **Liquidity Aggregation**: Combines liquidity from multiple sources
- **Fee Optimization**: Minimizes total trading costs

### Trading Features
- **Instant Swaps**: Execute trades with a single click
- **Price Quotes**: Get real-time quotes without committing
- **Slippage Protection**: Set maximum acceptable slippage
- **Transaction History**: Track all your trading activity

### User Experience
- **Modern UI**: Clean, intuitive interface
- **Real-time Updates**: Live prices and transaction status
- **Wallet Support**: Connect with Freighter and other Stellar wallets
- **Mobile Responsive**: Works on all devices

## Security

### Smart Contract Security
- **Audited Code**: Contracts undergo rigorous security audits
- **Upgrade Patterns**: Safe upgrade mechanisms for critical fixes
- **Access Control**: Proper permission management
- **Fail-safes**: Emergency shutdown capabilities

### API Security
- **Rate Limiting**: Prevents abuse and ensures stability
- **Input Validation**: Comprehensive parameter validation
- **HTTPS Only**: Encrypted communication
- **CORS Protection**: Secure cross-origin requests

### Frontend Security
- **Content Security Policy**: Prevents XSS attacks
- **Secure Connections**: HTTPS only in production
- **Input Sanitization**: Prevents injection attacks
- **Wallet Security**: Secure wallet integration

## Supported Tokens

### Native Assets
- **XLM**: Stellar Lumens (native)
- **USD Stablecoins**: USDC, USDT, DAI
- **Major Cryptocurrencies**: BTC, ETH, LTC
- **Stellar Tokens**: Various Stellar ecosystem tokens

### Adding New Tokens
New tokens can be added through:
1. Contract admin functions
2. Community proposals
3. Automated listings based on volume

## Supported DEXes

### Currently Integrated
- **Stellar DEX**: Native Stellar exchange
- **Soroswap DEX**: Advanced AMM protocol
- **StellarSwap**: User-friendly DEX
- **LumenSwap**: Stablecoin focused DEX

### Integration Process
New DEXes can be integrated by:
1. Contract registration
2. Fee structure configuration
3. Liquidity verification
4. Testing and validation

## Development Roadmap

### Phase 1: Core Features ✅
- [x] Basic swap functionality
- [x] DEX aggregation
- [x] Web interface
- [x] Backend API

### Phase 2: Advanced Features
- [ ] Multi-hop routing
- [ ] Limit orders
- [ ] Yield farming integration
- [ ] Advanced analytics

### Phase 3: Ecosystem Expansion
- [ ] Governance token
- [ ] DAO functionality
- [ ] Cross-chain bridges
- [ ] Mobile applications

## Contributing

We welcome contributions from the community! See our [Contributing Guide](./CONTRIBUTING.md) for details on how to get started.

### Development Setup
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

### Code Standards
- Follow Rust best practices for contracts
- Use TypeScript for frontend development
- Implement comprehensive error handling
- Write unit and integration tests

## Support

### Getting Help
- **Documentation**: Check these docs first
- **GitHub Issues**: Report bugs and request features
- **Discord Community**: Join our developer community
- **Email**: Contact the development team

### Troubleshooting
Common issues and solutions:
- **Contract Deployment**: Check account balance and network settings
- **API Connection**: Verify CORS and firewall settings
- **Frontend Build**: Clear cache and reinstall dependencies

## License

Soroswap Finance is licensed under the MIT License. See [LICENSE](../LICENSE) for details.

## Acknowledgments

- **Stellar Development Foundation**: For the amazing Stellar network
- **Soroban Team**: For the powerful smart contract platform
- **Community Contributors**: For feedback and contributions
- **DEX Partners**: For providing liquidity and integration support

---

*Last updated: December 1, 2023*
