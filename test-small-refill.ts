import { X402Client } from "/home/publius/dev/personal/x402-client/src/index";

const TEST_MNEMONIC =
  "square armor pledge excess staff explain midnight final hungry dose cinnamon buzz total dad purity alert gather zero rain paper swap bar rhythm cradle";

// Send refill to the stx402 address (just for testing - will lose those funds)
const RECIPIENT = "SP31JEZWX4S131326VKM05QKJ0TDGNVVE0CDWWVA2";

async function test() {
  console.log("Testing coin-refill with 0.1 STX...\n");

  const client = new X402Client({
    mnemonic: TEST_MNEMONIC,
    network: "mainnet",
  });

  const result = await client.call(
    "https://refill.pbtc21.dev/refill",
    {
      method: "POST",
      body: {
        token: "STX",
        amount: 100000, // 0.1 STX
        recipient: RECIPIENT,
      },
    }
  );

  console.log("Result:", JSON.stringify(result, null, 2));

  if (result.success) {
    console.log("\n✅ SUCCESS!");
    console.log("Payment TX:", (result as any).data?.payment?.txid);
    console.log("Refill TX:", (result as any).data?.refill?.txid);
  } else {
    console.log("\n❌ FAILED:", result.error);
  }
}

test().catch(console.error);
