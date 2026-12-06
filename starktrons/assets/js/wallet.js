// Starknet wallet connection (Argent X / Braavos).
// Starknet wallets inject window.starknet_argentX / window.starknet_braavos,
// or a generic window.starknet provider. No library needed for connect.
(function () {
  const btn = document.getElementById("connectBtn");
  const status = document.getElementById("walletStatus");
  if (!btn) return;

  let connectedAddress = null;

  function short(addr) {
    return addr && addr.length > 14 ? addr.slice(0, 8) + "…" + addr.slice(-6) : addr;
  }

  function getProvider() {
    return window.starknet_argentX || window.starknet_braavos || window.starknet || null;
  }

  function setConnected(address) {
    connectedAddress = address;
    btn.textContent = short(address);
    btn.classList.add("connected");
    if (status) {
      status.textContent = "Wallet connected: " + short(address) + " — you are ready for the mint.";
      status.classList.add("ok");
    }
  }

  btn.addEventListener("click", async () => {
    if (connectedAddress) return; // already connected
    const provider = getProvider();
    if (!provider) {
      if (status) status.textContent = "No Starknet wallet found. Install Argent X or Braavos, then try again.";
      window.open("https://www.argent.xyz/argent-x", "_blank", "noopener");
      return;
    }
    try {
      const accounts = await provider.enable({ starknetVersion: "v5" });
      const address = (accounts && accounts[0]) || provider.selectedAddress;
      if (address) setConnected(address);
      else if (status) status.textContent = "Connection was not approved in the wallet.";
    } catch (err) {
      if (status) status.textContent = "Connection rejected or failed. Please try again in your wallet.";
    }
  });

  window.StarktronsWallet = { getAddress: () => connectedAddress };
})();
