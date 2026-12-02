# Build in Public

Publish bite-sized technical content that attracts developers searching for working code examples of x402 agent payments and ERC-8004 standards.

## Tutorial Ideas (title-first, brand-second)

| Title | Target Platform | Key Hook |
|-------|----------------|----------|
| How to let an AI agent pay for APIs autonomously using the x402 rail (with TypeScript code) | Dev.to / Mirror | Shows concrete micro-payment flow |
| Building an ERC-8004 conformance fixture from scratch | Hashnode | Walks through the authority/work boundary |
| How I built a cross-chain intent parser in 48 hours | Medium | Timeline + lessons learned |
| Letting agents stake on-chain with silent verification | Dev.to | Demonstrates TEE + reputation flow |

## Publishing Checklist

- [ ] Write draft with problem-focused title (not "Kuberna Labs does X")
- [ ] Include 3-5 runnable TypeScript code snippets
- [ ] Add a short GIF or ASCII-terminal recording showing the code output
- [ ] Link to the relevant example in `examples/` as the live reference
- [ ] Add the repo link in the author bio
- [ ] Post on a weekday morning for max visibility
- [ ] Engage in comments for the first 2 hours (answer questions, thank readers)
- [ ] Cross-post to X (Twitter) with a thread, tag relevant accounts (elizaOS, Virtuals, Tollbeam)

## Example GIF ASCII Placeholder

```text
Step 1: npm install @kuberna/sdk
Step 2: import { KubernaSDK } from '@kuberna/sdk';
Step 3: const sdk = new KubernaSDK({ apiKey: 'your-key'});
Step 4: const intent = await sdk.intent.parse('swap 1 ETH for USDC on Base');
Step 5: await sdk.intent.create({ task: intent.task, budget: '10', deadline: 3600 });
```

## Distribution Targets

- **Dev.to** — tag `web3`, `typescript`, `ai-agents`
- **Hashnode** — tag `blockchain`, `smart-contracts`
- **Mirror** — tag `web3`, `agentic`
- **Medium** — tag `cryptocurrency`, `ai`, `startup`