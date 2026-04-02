# Soroswap Finance Deployment Guide

This guide covers the deployment of the Soroswap Finance DEX Aggregator across all components.

## Prerequisites

- Node.js 16+ 
- Rust 1.70+
- Soroban CLI
- Stellar account with testnet XLM
- Git

## Quick Start

### 1. Clone and Setup

```bash
git clone <repository-url>
cd Soroswap-Finance
```

### 2. Smart Contract Deployment

```bash
# Navigate to contracts directory
cd contracts

# Install Rust dependencies
cargo build --target wasm32-unknown-unknown --release

# Deploy to testnet
soroban contract deploy \
  --wasm target/wasm32-unknown-unknown/release/soroswap_contracts.wasm \
  --source SAAPYAPTTRZUXUR5L3J5ZG5WDW2CEOYU2W2J2K3D3XJQ5YQJQ5YQJQ5YQ \
  --network testnet

# Initialize contract
soroban contract invoke \
  --id <CONTRACT_ID> \
  --network testnet \
  -- \
  initialize \
  --admin GD...
```

### 3. Backend Deployment

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env
# Edit .env with your configuration

# Start the server
npm start
```

### 4. Frontend Deployment

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm start

# Or build for production
npm run build
```

## Detailed Deployment

### Smart Contracts

#### Contract Features
- DEX aggregation logic
- Multi-hop routing
- Fee calculation
- Slippage protection

#### Deployment Steps

1. **Build Contract**
```bash
cd contracts
cargo build --target wasm32-unknown-unknown --release
```

2. **Deploy to Network**
```bash
# Testnet
soroban contract deploy \
  --wasm target/wasm32-unknown-unknown/release/soroswap_contracts.wasm \
  --source YOUR_SECRET_KEY \
  --network testnet

# Mainnet (when ready)
soroban contract deploy \
  --wasm target/wasm32-unknown-unknown/release/soroswap_contracts.wasm \
  --source YOUR_SECRET_KEY \
  --network mainnet
```

3. **Initialize Contract**
```bash
soroban contract invoke \
  --id <DEPLOYED_CONTRACT_ID> \
  --network testnet \
  -- \
  initialize \
  --admin YOUR_ADMIN_ADDRESS
```

4. **Add Supported DEXes**
```bash
soroban contract invoke \
  --id <CONTRACT_ID> \
  --network testnet \
  -- \
  add_dex \
  --dex-name "Stellar DEX" \
  --dex-contract GD... \
  --fee-rate 30
```

### Backend API

#### Environment Configuration

Create `.env` file:
```env
PORT=3001
NODE_ENV=production
FRONTEND_URL=https://your-domain.com
STELLAR_NETWORK=mainnet
STELLAR_HORIZON_URL=https://horizon.stellar.org
AGGREGATOR_CONTRACT_ID=<DEPLOYED_CONTRACT_ID>
```

#### Production Deployment

**Using PM2:**
```bash
npm install -g pm2
pm2 start src/index.js --name soroswap-backend
pm2 startup
pm2 save
```

**Using Docker:**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3001
CMD ["npm", "start"]
```

```bash
docker build -t soroswap-backend .
docker run -d -p 3001:3001 soroswap-backend
```

### Frontend

#### Environment Setup

Create `.env` file:
```env
REACT_APP_API_URL=https://api.your-domain.com
REACT_APP_STELLAR_NETWORK=mainnet
REACT_APP_CONTRACT_ID=<DEPLOYED_CONTRACT_ID>
```

#### Production Deployment

**Netlify:**
```bash
npm run build
# Deploy dist folder to Netlify
```

**Vercel:**
```bash
npm install -g vercel
vercel --prod
```

**AWS S3 + CloudFront:**
```bash
npm run build
# Upload build folder to S3 bucket
# Configure CloudFront distribution
```

## Monitoring and Maintenance

### Health Checks

- Backend: `GET /health`
- Frontend: Monitor 404s and JavaScript errors
- Contracts: Monitor transaction success rates

### Log Monitoring

```bash
# Backend logs
pm2 logs soroswap-backend

# Contract events (using Stellar Explorer)
# Monitor contract transactions and events
```

### Security Considerations

1. **Smart Contract Security**
   - Regular audits
   - Test coverage > 90%
   - Upgrade patterns for critical fixes

2. **API Security**
   - Rate limiting
   - Input validation
   - HTTPS only
   - API keys for external services

3. **Frontend Security**
   - Content Security Policy
   - XSS protection
   - Secure wallet connections

## Scaling Considerations

### Backend Scaling
- Load balancer for multiple API instances
- Database connection pooling
- Redis caching for price data
- CDN for static assets

### Smart Contract Scaling
- Gas optimization
- Batch operations
- Off-chain computation where possible

### Frontend Scaling
- Code splitting
- Lazy loading
- Image optimization
- Service workers

## Troubleshooting

### Common Issues

1. **Contract Deployment Fails**
   - Check account balance
   - Verify network settings
   - Check contract size limits

2. **API Connection Issues**
   - Verify CORS settings
   - Check firewall rules
   - Validate environment variables

3. **Frontend Build Errors**
   - Clear node_modules and reinstall
   - Check Node.js version compatibility
   - Verify environment variables

### Support

For deployment issues:
1. Check logs
2. Verify configuration
3. Test with smaller amounts
4. Contact development team

## Backup and Recovery

### Data Backup
- Regular database backups
- Contract state snapshots
- Configuration version control

### Recovery Procedures
1. Restore from latest backup
2. Redeploy contracts if needed
3. Update frontend configuration
4. Verify all integrations

## Security Audit Checklist

- [ ] Smart contract audit completed
- [ ] API security testing
- [ ] Frontend security scan
- [ ] Infrastructure security review
- [ ] Access control verification
- [ ] Monitoring setup complete
