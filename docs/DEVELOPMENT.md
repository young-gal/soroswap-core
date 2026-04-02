# Development Setup Guide

This comprehensive guide will help you set up your development environment for contributing to Soroswap Finance.

## 🛠️ Prerequisites

### Required Software

- **Node.js** 16.0 or higher
- **npm** 8.0 or higher
- **Git** 2.30 or higher
- **Rust** 1.70 or higher
- **Docker** (optional, for containerized development)

### Platform-Specific Requirements

#### Windows
- Windows 10/11 with WSL2 recommended
- Visual Studio Build Tools or Visual Studio Community
- Git Bash or Windows Terminal

#### macOS
- Xcode Command Line Tools
- Homebrew (recommended for package management)

#### Linux
- Build tools (gcc, make, etc.)
- OpenSSL development libraries

## 🚀 Quick Start

### 1. Fork and Clone

```bash
# Fork the repository on GitHub, then clone your fork
git clone https://github.com/YOUR_USERNAME/Soroswap-Finance.git
cd Soroswap-Finance

# Add upstream remote
git remote add upstream https://github.com/Soroswap-Finance/Soroswap-Finance.git
```

### 2. Install Dependencies

```bash
# Install Rust and Soroban
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source ~/.cargo/env
rustup target add wasm32-unknown-unknown
cargo install soroban-cli

# Install Node.js dependencies
cd backend && npm install
cd ../frontend && npm install
```

### 3. Environment Setup

```bash
# Backend environment
cd backend
cp .env.example .env
# Edit .env with your configuration

# Frontend environment  
cd ../frontend
cp .env.example .env
# Edit .env with your configuration
```

### 4. Start Development

```bash
# Terminal 1: Backend Server
cd backend && npm run dev

# Terminal 2: Frontend Server
cd frontend && npm start

# Terminal 3: Contract Testing (optional)
cd contracts && cargo test
```

## 📁 Project Structure Deep Dive

```
Soroswap-Finance/
├── .github/                  # GitHub workflows and templates
│   ├── ISSUE_TEMPLATE/       # Issue templates for contributors
│   └── workflows/           # CI/CD and automation
├── contracts/                # Soroban smart contracts
│   ├── src/                 # Contract source code
│   ├── tests/               # Contract tests
│   └── Cargo.toml           # Rust dependencies
├── backend/                 # Node.js API server
│   ├── src/                 # Server source code
│   │   ├── routes/          # API endpoints
│   │   ├── middleware/      # Express middleware
│   │   ├── services/        # Business logic
│   │   └── utils/           # Utility functions
│   ├── tests/               # Backend tests
│   └── package.json         # Node.js dependencies
├── frontend/                # React web application
│   ├── public/              # Static assets
│   ├── src/                 # React source code
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── hooks/           # Custom hooks
│   │   ├── services/        # API services
│   │   └── utils/           # Utility functions
│   └── package.json        # Frontend dependencies
├── docs/                    # Documentation
├── scripts/                 # Development and deployment scripts
└── tests/                   # Integration tests
```

## 🔧 Development Workflow

### 1. Branch Strategy

```bash
# Create feature branch from main
git checkout main
git pull upstream main
git checkout -b feature/your-feature-name

# Create bugfix branch
git checkout -b fix/issue-number-description

# Create hotfix branch for urgent fixes
git checkout -b hotfix/urgent-fix-description
```

### 2. Making Changes

#### Smart Contracts

```bash
cd contracts

# Write your contract code in src/
# Add tests in tests/

# Run tests
cargo test

# Build for deployment
cargo build --target wasm32-unknown-unknown --release

# Test on local network
soroban contract deploy --wasm target/wasm32-unknown-unknown/release/soroswap_contracts.wasm --network standalone
```

#### Backend API

```bash
cd backend

# Add new endpoints in src/routes/
# Add business logic in src/services/
# Add middleware in src/middleware/

# Run tests
npm test

# Start development server
npm run dev

# Run with hot reload
npm run dev:watch
```

#### Frontend

```bash
cd frontend

# Create components in src/components/
# Create pages in src/pages/
# Add hooks in src/hooks/

# Run tests
npm test

# Start development server
npm start

# Build for production
npm run build
```

### 3. Testing

```bash
# Run all tests
npm run test:all

# Contract tests
cd contracts && cargo test

# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test

# Integration tests
npm run test:integration

# E2E tests
npm run test:e2e
```

### 4. Code Quality

```bash
# Linting
npm run lint

# Formatting
npm run format

# Type checking
npm run type-check

# Security audit
npm audit
```

## 🎯 Development Tasks

### Setting Up Local Stellar Network

```bash
# Install Stellar Quickstart
docker run --rm -it -p 8000:8000 stellar/quickstart:latest

# Or use Soroban standalone
soroban network standalone
```

### Environment Configuration

#### Backend (.env)

```env
# Server Configuration
PORT=3001
NODE_ENV=development

# Stellar Configuration
STELLAR_NETWORK=testnet
STELLAR_HORIZON_URL=https://horizon-testnet.stellar.org
STELLAR_PASSPHRASE="Test SDF Network ; September 2015"

# Contract Configuration
AGGREGATOR_CONTRACT_ID=YOUR_CONTRACT_ID

# External APIs
COINGECKO_API_KEY=your_api_key_here
```

#### Frontend (.env)

```env
REACT_APP_API_URL=http://localhost:3001
REACT_APP_STELLAR_NETWORK=testnet
REACT_APP_CONTRACT_ID=YOUR_CONTRACT_ID
REACT_APP_FREIGHTER_URL=https://freighter.app
```

## 🧪 Testing Guidelines

### Smart Contract Tests

```rust
// contracts/tests/test_swap.rs
use soroban_sdk::Env;

#[test]
fn test_swap_execution() {
    let env = Env::default();
    let contract_id = env.register_contract(None, SoroswapAggregator);
    let client = SoroswapAggregatorClient::new(&env, &contract_id);
    
    // Test swap logic
    let result = client.find_best_route(&swap_params);
    assert!(result.expected_output > 0);
}
```

### Backend Tests

```typescript
// backend/tests/api.test.ts
import request from 'supertest';
import app from '../src/app';

describe('Swap API', () => {
  test('should return swap quote', async () => {
    const response = await request(app)
      .post('/api/swap/quote')
      .send({
        tokenIn: 'XLM',
        tokenOut: 'USDC',
        amountIn: '100.0000000'
      });
    
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });
});
```

### Frontend Tests

```typescript
// frontend/src/components/__tests__/SwapInterface.test.tsx
import { render, screen } from '@testing-library/react';
import { SwapInterface } from '../SwapInterface';

test('renders swap interface', () => {
  render(<SwapInterface />);
  expect(screen.getByText('Swap')).toBeInTheDocument();
});
```

## 🐛 Debugging

### Smart Contract Debugging

```bash
# Use Soroban CLI for debugging
soroban contract invoke \
  --id CONTRACT_ID \
  --network testnet \
  -- \
  find_best_route \
  --token-in XLM \
  --token-out USDC \
  --amount-in 1000000000
```

### Backend Debugging

```bash
# Enable debug logging
DEBUG=* npm run dev

# Use VS Code debugger
# Add .vscode/launch.json configuration
```

### Frontend Debugging

```bash
# React DevTools
npm install react-devtools

# Redux DevTools (if using Redux)
npm install @redux-devtools/extension
```

## 🚀 Deployment

### Local Deployment

```bash
# Deploy contracts to local network
cd contracts
soroban contract deploy --wasm target/wasm32-unknown-unknown/release/soroswap_contracts.wasm --network standalone

# Start backend with local config
cd backend
npm run dev

# Build frontend for local testing
cd frontend
npm run build
npm run serve
```

### Testnet Deployment

```bash
# Deploy to Stellar testnet
cd contracts
soroban contract deploy \
  --wasm target/wasm32-unknown-unknown/release/soroswap_contracts.wasm \
  --source YOUR_SECRET_KEY \
  --network testnet

# Update backend config
cd backend
# Update .env with testnet settings

# Deploy frontend to Vercel/Netlify
cd frontend
npm run build
vercel --prod
```

## 📊 Performance Monitoring

### Backend Monitoring

```bash
# Add performance monitoring
npm install @sentry/node
npm install newrelic

# Health check endpoint
curl http://localhost:3001/health
```

### Frontend Monitoring

```bash
# Add performance monitoring
npm install @sentry/react
npm install web-vitals
```

## 🔒 Security Best Practices

### Smart Contract Security

```rust
// Always validate inputs
pub fn swap(&self, env: Env, params: SwapParams) -> Result<(), Error> {
    require!(params.amount_in > 0, Error::InvalidAmount);
    require!(params.deadline > env.ledger().timestamp(), Error::Expired);
    
    // Implement logic
    Ok(())
}
```

### API Security

```typescript
// Input validation
import Joi from 'joi';

const swapSchema = Joi.object({
  tokenIn: Joi.string().required(),
  amountIn: Joi.number().positive().required()
});

// Rate limiting
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
```

### Frontend Security

```typescript
// Sanitize user input
import DOMPurify from 'dompurify';

const cleanInput = DOMPurify.sanitize(userInput);

// Use Content Security Policy
// Add to index.html or server headers
```

## 🤝 Contributing Tips

### Before You Code

1. **Read the issue carefully** - understand requirements
2. **Check existing code** - look for similar implementations
3. **Plan your approach** - break down into small steps
4. **Ask questions** - clarify uncertainties early

### While You Code

1. **Write tests first** - test-driven development
2. **Commit frequently** - small, logical commits
3. **Follow style guides** - consistent formatting
4. **Document your code** - comments and README updates

### Before You Submit

1. **Run all tests** - ensure nothing is broken
2. **Check code coverage** - aim for high coverage
3. **Update documentation** - keep docs in sync
4. **Test manually** - verify functionality

## 📚 Learning Resources

### Soroban Development
- [Soroban Documentation](https://docs.soroban.stellar.org)
- [Stellar Developer Portal](https://developers.stellar.org)
- [Rust Book](https://doc.rust-lang.org/book)

### React Development
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

### Backend Development
- [Express.js Guide](https://expressjs.com/en/guide)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [API Design Guidelines](https://restfulapi.net)

## 🆘 Getting Help

### Community Support

- **Discord**: #development channel
- **GitHub Discussions**: Ask questions
- **Stack Overflow**: Tag with `soroswap-finance`

### Office Hours

- **When**: Thursdays 3PM UTC
- **Where**: Discord voice channel
- **Topics**: Development help, code reviews, architecture

### Contact Maintainers

- **Smart Contracts**: @stellar-contracts
- **Backend**: @nodejs-expert
- **Frontend**: @react-developer
- **General**: @soroswap-dev

---

Happy coding! 🚀

*Last updated: December 1, 2023*
