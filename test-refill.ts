import { X402Client } from "/home/publius/dev/personal/x402-client/src/index";

const TEST_MNEMONIC =
  "square armor pledge excess staff explain midnight final hungry dose cinnamon buzz total dad purity alert gather zero rain paper swap bar rhythm cradle";

// Recipient for the refill (must be different from refill wallet)
// Using the old payment address which has accumulated funds
const RECIPIENT = "SP31JEZWX4S131326VKM05QKJ0TDGNVVE0CDWWVA2";

async function testCoinRefill() {
  console.log("Creating x402 client...");

  const client = new X402Client({
    mnemonic: TEST_MNEMONIC,
    network: "mainnet",
  });

  console.log("\nGetting quote first...");
  const quote = await client.quote(
    "https://refill.pbtc21.dev/refill",
    {
      method: "POST",
      body: {
        token: "STX",
        amount: 1000000, // 1 STX
        recipient: RECIPIENT,
      },
    }
  );

  console.log("Quote:", JSON.stringify(quote, null, 2));
  console.log(`\nCost: ${parseInt(quote?.maxAmountRequired || "0") / 1000000} STX`);

  console.log("\nMaking paid call...");
  const result = await client.call(
    "https://refill.pbtc21.dev/refill",
    {
      method: "POST",
      body: {
        token: "STX",
        amount: 1000000, // 1 STX
        recipient: RECIPIENT,
      },
    }
  );

  console.log("\nResult:", JSON.stringify(result, null, 2));
}

testCoinRefill().catch(console.error);
