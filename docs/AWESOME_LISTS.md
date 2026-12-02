# Awesome Lists & Showcase Submissions

Expand your reach by submitting Kuberna Labs to curated directories. These lists drive steady, long-term organic traffic from developers actively searching for working code examples.

## AI Agent Lists

| List | URL | Notes |
|------|-----|-------|
| Awesome AI Agents | <https://github.com/ziishanov/awesome-ai-agents> | Submit PR with `@kuberna/sdk` description |
| Awesome Autonomous Agents | <https://github.com/kuzeyozcan/awesome-autonomous-agents> | Highlight cross-chain intent execution |
| Awesome MCP Servers | <https://github.com/modelcontextprotocol/awesome-mcp-servers> | If exposing intent parser as MCP tool |

## Web3 & Intent Lists

| List | URL | Notes |
|------|-----|-------|
| Awesome Account Abstraction | <https://github.com/gnidan/awesome-account-abstraction> | Mention x402 micro-payments |
| Awesome Web3 | <https://github.com/Asing101/awesome-web3> | Include ERC-8004 reputation |
| Awesome Base | <https://github.com/base-ecosystem/awesome-base> | Show Base Sepolia deployments |
| Awesome Solidity | <https://github.com/freecodecamp/awesome-solidity> | Reference smart contract patterns |

## Hackathon & Grant Showcases

| Program | URL | Status |
|---------|-----|--------|
| Base Batches | <https://base.org/batches> | Submit Kuberna Labs as featured project |
| ETHGlobal showcases | <https://ethglobal.com/showcase> | Eligible for agent-track hacks |
| Solana ecosystem directories | <https://solana.com/ecosystem> | If adding Solana support later |

## Submission Template

When submitting a PR to any awesome list, use this markdown template:

```markdown## Kuberna Labs

**The Full-Stack Platform for Agentic Web3.** Build, deploy, certify, and monetize autonomous AI agents that execute real work across decentralized networks.

- **x402 Agent Payments**: Agents pay for resources via EIP-3009, real money on Base mainnet
- **Cross-Chain by Default**: Ethereum, Base, Polygon, Arbitrum, Solana
- **TEE Support**: Intel SGX enclave provisioning for secure execution
- **SilentVerify**: Post-quantum certificate issuance for agents and chain state
- **ERC-8004 Reputation**: On-chain agent reputation with verifiable alignment
- **SDK**: `@kuberna/sdk` npm package — 5-line quick start, no full stack required
- **Live Proof**: 128/128 x402 payments settled · 20/20 conformance vectors passing · 7/7 SilentVerify E2E

> Install in 10 seconds: `npm install @kuberna/sdk`
> ```typescript
> import { KubernaSDK } from '@kuberna/sdk';
> const sdk = new KubernaSDK({ apiKey: 'your-key' });
> const intent = await sdk.intent.parse('swap 1 ETH for USDC on Base');
> ```
```