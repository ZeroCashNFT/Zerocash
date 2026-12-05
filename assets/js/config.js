/* Zerocash ($ZEC) — central project configuration.
   Edit values here only; index.html and assets/js/main.js read from this file.
   Loaded synchronously in <head> so the mint/token values are ready
   before main.js runs. */

// Preserve the original inline behaviour: flag that JavaScript is available
// as early as possible, so the reveal animations in style.css apply correctly.
document.documentElement.className += " js";

window.ZEROCASH_CONFIG = {
  projectName: "Zerocash",
  ticker: "$ZEC",

  token: {
    totalSupply: 1000000000,
    totalSupplyLabel: "1B",
    feeBuyPercent: 3,
    feeSellPercent: 3,
    // Contract address is not published yet. Leave empty while COMING SOON:
    // the COPY button in the Token section stays disabled on purpose,
    // so it can never show a false "Copied!" message.
    contractAddress: "",
    contractAddressStatus: "COMING SOON"
  },

  nft: {
    supply: 2222,
    maxPerWallet: 5
  },

  mint: {
    status: "COMING SOON",
    url: "",
    price: null,
    currency: "",
    minted: 0,
    start: null
  },

  // The Connect Wallet button in the Mint section is live (EIP-1193).
  // Connecting never enables minting by itself: mint stays COMING SOON
  // until the contracts are ready.
  walletConnectEnabled: true
};
