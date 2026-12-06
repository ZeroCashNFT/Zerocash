// Main: config-driven mint facts, marquee, quantity control.
(function () {
  const cfg = window.STARKTRONS_CONFIG || {};

  // Mint facts from config
  const priceEl = document.getElementById("mintPrice");
  const dateEl = document.getElementById("mintDate");
  const contractEl = document.getElementById("contractAddr");
  if (priceEl && cfg.mintPrice) priceEl.textContent = cfg.mintPrice;
  if (dateEl && cfg.mintDate) dateEl.textContent = cfg.mintDate;
  if (contractEl && cfg.contractAddress) contractEl.textContent = cfg.contractAddress;

  // Marquee: featured token numbers scrolling by
  const track = document.getElementById("marqueeTrack");
  if (track) {
    const words = [];
    for (let i = 1; i <= 12; i++) {
      const n = Math.round((1111 / 12) * i);
      words.push("<span>STARKTRON <b>#" + String(n).padStart(4, "0") + "</b></span><span>·</span>");
    }
    const half = words.join("");
    track.innerHTML = half + half; // duplicated for a seamless loop
  }

  // Quantity control (1 .. maxPerWallet)
  const input = document.getElementById("qtyInput");
  const max = cfg.maxPerWallet || 10;
  const clamp = () => {
    let v = parseInt(input.value, 10);
    if (isNaN(v) || v < 1) v = 1;
    if (v > max) v = max;
    input.value = v;
  };
  document.getElementById("qtyMinus").addEventListener("click", () => { input.value = parseInt(input.value, 10) - 1; clamp(); });
  document.getElementById("qtyPlus").addEventListener("click", () => { input.value = parseInt(input.value, 10) + 1; clamp(); });
  input.addEventListener("change", clamp);

  // Mint button stays disabled until a contract address is configured.
  const mintBtn = document.getElementById("mintBtn");
  if (mintBtn && cfg.contractAddress) {
    mintBtn.disabled = false;
    mintBtn.textContent = "MINT NOW";
    mintBtn.addEventListener("click", () => {
      const status = document.getElementById("walletStatus");
      const addr = window.StarktronsWallet && window.StarktronsWallet.getAddress();
      if (!addr) {
        if (status) status.textContent = "Connect your Starknet wallet first.";
        return;
      }
      if (status) status.textContent = "Mint transaction flow is not wired yet — contract integration pending.";
    });
  }
})();
