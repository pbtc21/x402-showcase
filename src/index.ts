const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>x402 Endpoints | Stacks Pay-Per-Use APIs</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, monospace;
            background: #0a0a0a;
            color: #e0e0e0;
            min-height: 100vh;
            padding: 2rem 1rem;
        }
        .container { max-width: 900px; margin: 0 auto; }
        header {
            text-align: center;
            margin-bottom: 3rem;
            padding-bottom: 2rem;
            border-bottom: 1px solid #333;
        }
        h1 {
            font-size: 2.5rem;
            color: #f7931a;
            margin-bottom: 0.5rem;
        }
        .tagline {
            color: #888;
            font-size: 1.1rem;
        }
        .badge {
            display: inline-block;
            background: #1a1a1a;
            border: 1px solid #333;
            padding: 0.25rem 0.75rem;
            border-radius: 1rem;
            font-size: 0.75rem;
            margin-top: 1rem;
            color: #f7931a;
        }
        .endpoints { display: flex; flex-direction: column; gap: 1.5rem; }
        .endpoint {
            background: #111;
            border: 1px solid #222;
            border-radius: 8px;
            padding: 1.5rem;
            transition: border-color 0.2s;
        }
        .endpoint:hover { border-color: #f7931a; }
        .endpoint-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 1rem;
        }
        .endpoint h2 {
            font-size: 1.25rem;
            color: #fff;
        }
        .endpoint .price {
            background: #1a2f1a;
            color: #4ade80;
            padding: 0.25rem 0.75rem;
            border-radius: 4px;
            font-size: 0.85rem;
            font-weight: 500;
        }
        .endpoint .description {
            color: #999;
            margin-bottom: 1rem;
            line-height: 1.5;
        }
        .endpoint .url {
            background: #0a0a0a;
            padding: 0.75rem 1rem;
            border-radius: 4px;
            font-family: monospace;
            font-size: 0.85rem;
            color: #888;
            word-break: break-all;
            margin-bottom: 1rem;
        }
        .endpoint .meta {
            display: flex;
            gap: 1rem;
            flex-wrap: wrap;
        }
        .meta-item {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.8rem;
            color: #666;
        }
        .meta-item span { color: #888; }
        .tokens {
            display: flex;
            gap: 0.5rem;
        }
        .token {
            background: #1a1a1a;
            padding: 0.2rem 0.5rem;
            border-radius: 3px;
            font-size: 0.75rem;
            color: #aaa;
        }
        .token.stx { color: #f7931a; border: 1px solid #f7931a33; }
        .token.sbtc { color: #ff9f00; border: 1px solid #ff9f0033; }
        .sdk-section {
            margin-top: 3rem;
            padding-top: 2rem;
            border-top: 1px solid #333;
        }
        .sdk-section h3 {
            margin-bottom: 1rem;
            color: #fff;
        }
        .code-block {
            background: #0a0a0a;
            border: 1px solid #222;
            border-radius: 8px;
            padding: 1rem;
            overflow-x: auto;
        }
        pre {
            font-family: 'SF Mono', monospace;
            font-size: 0.85rem;
            line-height: 1.5;
        }
        .keyword { color: #c586c0; }
        .string { color: #ce9178; }
        .comment { color: #6a9955; }
        .func { color: #dcdcaa; }
        footer {
            margin-top: 3rem;
            padding-top: 2rem;
            border-top: 1px solid #333;
            text-align: center;
            color: #666;
            font-size: 0.85rem;
        }
        footer a { color: #f7931a; text-decoration: none; }
        footer a:hover { text-decoration: underline; }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <h1>x402 Endpoints</h1>
            <p class="tagline">Pay-per-use APIs on Stacks blockchain</p>
            <div class="badge">HTTP 402 Payment Required Protocol</div>
        </header>

        <div class="endpoints">
            <div class="endpoint">
                <div class="endpoint-header">
                    <h2>Coin Refill</h2>
                    <span class="price">0.1 STX</span>
                </div>
                <p class="description">
                    Instantly refill any Stacks wallet with STX or sBTC. Perfect for testing,
                    onboarding new users, or topping up wallets programmatically.
                </p>
                <div class="url">POST https://coin-refill.p-d07.workers.dev/refill</div>
                <div class="meta">
                    <div class="meta-item">
                        <span>Accepts:</span>
                        <div class="tokens">
                            <span class="token stx">STX</span>
                            <span class="token sbtc">sBTC</span>
                        </div>
                    </div>
                    <div class="meta-item">
                        <span>Category:</span> utility
                    </div>
                </div>
            </div>

            <div class="endpoint">
                <div class="endpoint-header">
                    <h2>sBTC Yield Calculator</h2>
                    <span class="price">0.001 STX</span>
                </div>
                <p class="description">
                    Calculate potential yield on sBTC deposits. Returns APY projections
                    based on current DeFi rates and historical performance.
                </p>
                <div class="url">POST https://sbtc-yield-x402.p-d07.workers.dev/calculate-yield</div>
                <div class="meta">
                    <div class="meta-item">
                        <span>Accepts:</span>
                        <div class="tokens">
                            <span class="token stx">STX</span>
                        </div>
                    </div>
                    <div class="meta-item">
                        <span>Category:</span> defi
                    </div>
                </div>
            </div>

            <div class="endpoint">
                <div class="endpoint-header">
                    <h2>sBTC Yield Vault - Deposit</h2>
                    <span class="price">0.003 STX</span>
                </div>
                <p class="description">
                    Deposit sBTC into a yield-generating vault. Automatically compounds
                    interest and manages positions across DeFi protocols.
                </p>
                <div class="url">POST https://sbtc-yield-vault.p-d07.workers.dev/deposit</div>
                <div class="meta">
                    <div class="meta-item">
                        <span>Accepts:</span>
                        <div class="tokens">
                            <span class="token stx">STX</span>
                            <span class="token sbtc">sBTC</span>
                        </div>
                    </div>
                    <div class="meta-item">
                        <span>Category:</span> defi
                    </div>
                </div>
            </div>

            <div class="endpoint">
                <div class="endpoint-header">
                    <h2>sBTC Yield Vault - Withdraw</h2>
                    <span class="price">0.003 STX</span>
                </div>
                <p class="description">
                    Withdraw sBTC plus accrued yield from the vault. Includes automatic
                    position unwinding and fee calculation.
                </p>
                <div class="url">POST https://sbtc-yield-vault.p-d07.workers.dev/withdraw</div>
                <div class="meta">
                    <div class="meta-item">
                        <span>Accepts:</span>
                        <div class="tokens">
                            <span class="token stx">STX</span>
                            <span class="token sbtc">sBTC</span>
                        </div>
                    </div>
                    <div class="meta-item">
                        <span>Category:</span> defi
                    </div>
                </div>
            </div>
        </div>

        <section class="sdk-section">
            <h3>Quick Start with SDK</h3>
            <div class="code-block">
<pre><span class="comment">// Install: npm install @pbtc21/x402-client</span>
<span class="keyword">import</span> { X402Client } <span class="keyword">from</span> <span class="string">"@pbtc21/x402-client"</span>;

<span class="keyword">const</span> client = <span class="keyword">new</span> <span class="func">X402Client</span>({
  mnemonic: <span class="string">"your wallet mnemonic"</span>,
  network: <span class="string">"mainnet"</span>
});

<span class="comment">// Call any endpoint - payment is automatic</span>
<span class="keyword">const</span> result = <span class="keyword">await</span> client.<span class="func">call</span>(
  <span class="string">"https://coin-refill.p-d07.workers.dev/refill"</span>,
  {
    body: { token: <span class="string">"STX"</span>, amount: 1000000, recipient: <span class="string">"SP..."</span> }
  }
);

console.<span class="func">log</span>(result.data, result.payment.txid);</pre>
            </div>
        </section>

        <footer>
            <p>
                Registered on <a href="https://stx402.com" target="_blank">stx402.com</a> |
                SDK: <a href="https://github.com/pbtc21/x402-client" target="_blank">@pbtc21/x402-client</a>
            </p>
        </footer>
    </div>
</body>
</html>`;

export default {
  async fetch(): Promise<Response> {
    return new Response(HTML, {
      headers: { "Content-Type": "text/html" }
    });
  }
};
