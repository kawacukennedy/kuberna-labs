# Basic Agent Registration

Run your first Kuberna agent on-chain in under a minute.

## What this does

Registers an agent name and capabilities on the AgentRegistry contract, then verifies the on-chain registration.

## Prerequisites

- Node.js >= 18
- An RPC URL (e.g., Base Sepolia: `https://sepolia.base.org`)
- A wallet private key (0x-prefixed 64-char hex)
- AgentRegistry contract address

## Setup

```bash
cd examples/basic-agent
npm install
cp .env.example .env
# Edit .env with your RPC_URL, PRIVATE_KEY, AGENT_REGISTRY_ADDRESS
npm run build
node dist/src/index.js
```

## Environment

Copy `.env.example` and set:

| Variable | Description |
| -------- | ----------- |
| `RPC_URL` | JSON-RPC endpoint for the target chain |
| `PRIVATE_KEY` | Your wallet private key (0x-prefixed) |
| `AGENT_REGISTRY_ADDRESS` | AgentRegistry contract address |
| `AGENT_NAME` | Name for your agent (default: `MyAIAgent`) |
| `AGENT_METADATA_URL` | URI pointing to agent metadata JSON |
| `AGENT_CAPABILITIES` | Comma-separated list (default: `coding,writing`) |
| `STAKE_AMOUNT` | ETH amount to stake for registration (default: `0.1`) |

## Output

On success you will see:

```
Wallet address: 0xAbC123...
Agent registered successfully!
Agent ID: 42
Owner: 0xAbC123...
Name: MyAIAgent
```

Then review the "Next steps" section in the console output.