# Pay-per-API-Research-Agent

Run a research agent that pays for API calls via the x402 micro-payment rail.

## What this does

Creates a spending session and initiates an x402 payment for a research API call, demonstrating the micro-payment flow.

## Prerequisites

- Node.js >= 18
- An RPC URL (e.g., Base Mainnet: `https://rpc.blazingnode.com`)
- A wallet private key (0x-prefixed 64-char hex)
- x402 Payment contract address
- SDK API key

## Setup

```bash
cd examples/pay-per-api-research-agent
npm install
cp .env.example .env
# Edit .env with your RPC_URL, PRIVATE_KEY, X402_PAYMENT_ADDRESS, SDK_API_KEY
npm run build
node dist/src/index.js
```

## Environment

Copy `.env.example` and set:

| Variable | Description |
| -------- | ----------- |
| `RPC_URL` | JSON-RPC endpoint for the target chain |
| `PRIVATE_KEY` | Your wallet private key (0x-prefixed 64-char hex) |
| `X402_PAYMENT_ADDRESS` | x402 Payment contract address |
| `SDK_API_KEY` | Your Kuberna SDK API key |
| `BUDGET` | ETH amount to allocate for API payments (default: `1.0`) |

## Output

On success you will see:

```
Wallet address: 0xAbC123...
Kite wallet connected: did:kite:...
Spending session created: session_abc123
x402 payment created: pay_xyz789
Amount: 25
Asset: USDC
```

Then review the "Next steps" section in the console output.