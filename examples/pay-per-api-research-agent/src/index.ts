import { ethers } from 'ethers';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// x402 Payment ABI (simplified for example)
const x402PaymentABI = [
  'event PaymentInitiated(uint256 indexed paymentId, address indexed agent, string asset, uint256 amount)',
  'event PaymentCompleted(uint256 indexed paymentId, bool success)',
];

async function main() {
  try {
    console.log('Kuberna Labs - Pay-per-API-Research-Agent Example\n');

    // 1. Connect to blockchain
    console.log('Connecting to blockchain...');
    const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
    const wallet = new ethers.Wallet(process.env.PRIVATE_KEY!, provider);

    console.log(`Connected to network (Chain ID: ${(await provider.getNetwork()).chainId})`);
    console.log(`Wallet address: ${wallet.address}\n`);

    // 2. Check balance
    const balance = await provider.getBalance(wallet.address);
    console.log(`Wallet balance: ${ethers.formatEther(balance)} ETH`);

    const budget = ethers.parseEther(process.env.BUDGET || '1.0');
    if (balance < budget) {
      throw new Error('Insufficient balance for budget');
    }

    // 3. Load x402 contract
    console.log('Loading x402 Payment contract...');
    const x402Payment = new ethers.Contract(
      process.env.X402_PAYMENT_ADDRESS!,
      x402PaymentABI,
      wallet
    );
    console.log(`Contract loaded at: ${process.env.X402_PAYMENT_ADDRESS}\n`);

    // 4. Initialize SDK with x402
    const sdkApiKey = process.env.SDK_API_KEY || 'your-api-key';
    const kiteConnected = await sdk.kite.connectWallet(wallet.address);

    console.log('Kite wallet connected:', kiteConnected.kiteDid);

    // 5. Create spending session for research agent
    const session = await sdk.kite.createSession({
      agentId: 'research-agent-1',
      taskSummary: 'Daily market research and analysis',
      maxAmountPerTx: 50,
      maxTotalAmount: 500,
      ttl: '24h',
    });

    console.log('Spending session created:', session.sessionId);
    console.log('Max per tx:', session.maxAmountPerTx);
    console.log('Max total:', session.maxTotalAmount);
    console.log('TTL:', session.ttl);

    // 6. Create x402 payment for API call
    const payment = await sdk.kite.createX402Payment({
      sessionId: session.sessionId,
      agentKiteDid: kiteConnected.kiteDid,
      amount: 25,
      asset: 'USDC',
      network: 'base',
    });

    console.log('x402 payment created:', payment.kitePaymentId);
    console.log('Amount:', payment.amount);
    console.log('Asset:', payment.asset);

    // 7. Settle the payment (simulated - would need proper signature in production)
    console.log('Payment ready for settlement under session limits');

    console.log('Example completed successfully!');
    console.log('\nNext steps:');
    console.log('   - Test with real x402 settlement');
    console.log('   - Adjust session limits for production use');
    console.log('   - Read the x402 payment documentation\n');

  } catch (error: any) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

// Run the example
main();