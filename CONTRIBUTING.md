# Contributing to Soroswap Finance

Thank you for your interest in contributing to Soroswap Finance! This document provides guidelines and information for contributors who want to help build the future of DEX aggregation on Stellar.

## 🎯 How to Contribute

### For DripsNetwork Contributors

We welcome contributors from DripsNetwork to apply for issues and help build Soroswap Finance. Here's how you can get started:

1. **Set up your development environment** (see [Development Setup](#development-setup))
2. **Browse open issues** labeled `dripsnetwork` or `good first issue`
3. **Claim an issue** by commenting with your DripsNetwork address
4. **Submit a pull request** with your implementation
5. **Get paid** through DripsNetwork upon successful merge

### Types of Contributions

We welcome contributions in the following areas:

- 🛠️ **Smart Contract Development**: Soroban contracts, testing, security
- 🌐 **Frontend Development**: React components, UI/UX improvements
- ⚙️ **Backend Development**: API endpoints, integrations, performance
- 📚 **Documentation**: Guides, API docs, tutorials
- 🧪 **Testing**: Unit tests, integration tests, security audits
- 🎨 **Design**: UI/UX design, graphics, branding
- 🔧 **DevOps**: CI/CD, deployment, monitoring

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ 
- Rust 1.70+
- Soroban CLI
- Git
- GitHub account
- DripsNetwork wallet (for funding)

### Development Setup

1. **Fork the Repository**
   ```bash
   # Fork on GitHub, then clone your fork
   git clone https://github.com/YOUR_USERNAME/Soroswap-Finance.git
   cd Soroswap-Finance
   ```

2. **Set Up Development Environment**
   ```bash
   # Install backend dependencies
   cd backend && npm install
   
   # Install frontend dependencies
   cd ../frontend && npm install
   
   # Set up Rust environment for contracts
   cd ../contracts
   rustup target add wasm32-unknown-unknown
   cargo install soroban-cli
   ```

3. **Configure Environment**
   ```bash
   # Copy environment files
   cd backend && cp .env.example .env
   cd ../frontend && cp .env.example .env
   
   # Edit with your configuration
   ```

4. **Run Development Servers**
   ```bash
   # Terminal 1: Backend
   cd backend && npm run dev
   
   # Terminal 2: Frontend  
   cd frontend && npm start
   
   # Terminal 3: Contracts (for testing)
   cd contracts && cargo test
   ```

## 📝 Issue Guidelines

### Finding Issues

- **Good First Issues**: Labeled `good first issue` - perfect for newcomers
- **DripsNetwork Issues**: Labeled `dripsnetwork` - eligible for Drips funding
- **Bug Reports**: Labeled `bug` - help us fix problems
- **Feature Requests**: Labeled `enhancement` - suggest new features
- **Documentation**: Labeled `documentation` - improve docs

### Claiming Issues for DripsNetwork

1. Find an issue labeled `dripsnetwork` or `good first issue`
2. Comment on the issue with:
   ```
   I'd like to work on this issue. My DripsNetwork address is: [YOUR_DRIPS_ADDRESS]
   ```
3. Wait for maintainers to assign the issue to you
4. Start working on the solution
5. Submit your pull request

### Issue Templates

When creating new issues, please use our templates:

- **Bug Report**: Use `bug_report.md`
- **Feature Request**: Use `feature_request.md`
- **DripsNetwork Application**: Use `dripsnetwork_application.md`

## 💻 Coding Standards

### General Guidelines

- **Follow existing code style** in each component
- **Write clear, descriptive commit messages**
- **Add tests for new functionality**
- **Update documentation** when needed
- **Keep pull requests focused** on a single feature/fix

### Smart Contracts (Rust/Soroban)

```rust
// Use clear naming conventions
pub fn calculate_optimal_route(env: &Env, params: &SwapParams) -> RouteResult {
    // Add comments for complex logic
    let best_route = self.find_best_dex_route(env, params)?;
    
    // Always handle errors properly
    Ok(best_route)
}
```

### Frontend (TypeScript/React)

```typescript
// Use TypeScript interfaces
interface SwapQuote {
  expectedOutput: string;
  route: string[];
  totalFee: string;
}

// Use functional components with hooks
const SwapInterface: React.FC = () => {
  const [quote, setQuote] = useState<SwapQuote | null>(null);
  
  return <div>...</div>;
};
```

### Backend (Node.js/TypeScript)

```typescript
// Use proper error handling
export const getSwapQuote = async (params: SwapParams): Promise<SwapQuote> => {
  try {
    const quote = await calculateQuote(params);
    return quote;
  } catch (error) {
    throw new Error(`Failed to get quote: ${error.message}`);
  }
};
```

## 🧪 Testing

### Running Tests

```bash
# Smart contract tests
cd contracts && cargo test

# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test

# Integration tests
npm run test:integration
```

### Test Coverage

- **Smart Contracts**: Aim for 90%+ coverage
- **Backend API**: Test all endpoints
- **Frontend**: Test components and user flows

## 📦 Pull Request Process

### Before Submitting

1. **Run all tests** and ensure they pass
2. **Update documentation** if needed
3. **Check code formatting** with linters
4. **Test your changes** manually

### Pull Request Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] All tests pass
- [ ] Manual testing completed
- [ ] Integration tests added

## DripsNetwork
My DripsNetwork address: [YOUR_DRIPS_ADDRESS]
```

### Review Process

1. **Automated checks** (tests, linting)
2. **Code review** by maintainers
3. **Security review** for contract changes
4. **Integration testing**
5. **Approval and merge**

## 💰 DripsNetwork Integration

### Getting Paid

1. **Set up DripsNetwork wallet** at [drips.network](https://drips.network)
2. **Provide your address** when claiming issues
3. **Complete the work** and submit PR
4. **Get approved** by maintainers
5. **Receive payment** automatically via Drips

### Funding Tiers

- **Small Issues**: 10-50 DRIPS
- **Medium Issues**: 50-200 DRIPS  
- **Large Issues**: 200-500 DRIPS
- **Security Issues**: 500-1000 DRIPS

### Issue Categories

- **🐛 Bug Fixes**: 10-100 DRIPS
- **✨ Features**: 50-500 DRIPS
- **📚 Documentation**: 10-50 DRIPS
- **🧪 Testing**: 20-100 DRIPS
- **🔒 Security**: 100-1000 DRIPS

## 🏆 Recognition

### Contributor Benefits

- **GitHub Contributors** section in README
- **DripsNetwork leaderboard** participation
- **Soroswap token allocation** (future)
- **Governance rights** in protocol decisions
- **Merchandise and swag** for top contributors

### Leaderboard

Top contributors will be featured in:
- Project README
- Website
- Social media
- Community calls

## 🤝 Community

### Getting Help

- **Discord**: Join our [developer community](https://discord.gg/soroswap)
- **GitHub Discussions**: Ask questions and share ideas
- **Twitter**: Follow @SoroswapFinance for updates
- **Email**: dev@soroswap.finance for private questions

### Community Guidelines

- **Be respectful** and inclusive
- **Help others** learn and grow
- **Share knowledge** generously
- **Constructive feedback** only
- **Follow the code of conduct**

## 🔒 Security

### Security Best Practices

1. **Never commit secrets** or private keys
2. **Use secure coding** practices
3. **Report vulnerabilities** privately
4. **Follow security guidelines** for smart contracts
5. **Get security reviews** for critical changes

### Vulnerability Reporting

If you find a security vulnerability:

1. **Do not open a public issue**
2. **Email security@soroswap.finance**
3. **Include detailed description** and reproduction steps
4. **Wait for our response** before disclosing
5. **Receive bounty** via DripsNetwork

## 📋 Project Structure

```
Soroswap-Finance/
├── .github/              # GitHub workflows and templates
├── contracts/            # Soroban smart contracts
├── frontend/             # React web application
├── backend/              # Node.js API server
├── docs/                 # Documentation
├── scripts/              # Development scripts
├── tests/                # Integration tests
├── .gitignore
├── LICENSE
├── README.md
└── CONTRIBUTING.md
```

## 🚀 Deployment

### Testnet Deployment

Contributors can deploy to testnet for testing:

```bash
# Deploy contracts to testnet
cd contracts
soroban contract deploy --wasm target/wasm32-unknown-unknown/release/soroswap_contracts.wasm --network testnet

# Deploy backend
cd backend && npm run deploy:testnet

# Deploy frontend
cd frontend && npm run build && npm run deploy:testnet
```

### Mainnet Deployment

Only maintainers can deploy to mainnet. Contributors can help with:
- **Testing** mainnet deployments
- **Monitoring** production systems
- **Incident response** and fixes

## 📞 Contact

### Project Maintainers

- **Lead Developer**: @soroswap-dev
- **Smart Contract Lead**: @stellar-contracts
- **Frontend Lead**: @react-stellar
- **Community Manager**: @soroswap-cm

### Office Hours

- **Weekly**: Thursdays 3PM UTC
- **Location**: Discord voice channel
- **Topics**: Development help, Q&A, planning

---

Thank you for contributing to Soroswap Finance! Together we're building the future of DeFi on Stellar. 🚀

*Last updated: December 1, 2023*
