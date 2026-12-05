/* Zerocash ($ZEC) — Connect Wallet (EIP-1193, e.g. MetaMask).
   Loaded after main.js. The button lives in the Mint section only.
   Connecting a wallet does NOT enable minting: the MINT button stays
   disabled (COMING SOON) until the contracts are ready.
   No network is ever forced: the wallet stays on whatever chain the
   visitor already uses, and the chain is never blocked or switched. */
(function () {
  "use strict";

  // "0x1234567890abcdef..." -> "0x1234…cdef"
  function formatAddress(address) {
    if (!address || typeof address !== "string") return "";
    if (address.length <= 10) return address;
    return address.slice(0, 6) + "…" + address.slice(-4);
  }

  // Exposed for tests / debugging; harmless in the browser.
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { formatAddress: formatAddress };
  }
  if (typeof window === "undefined" || typeof document === "undefined") return;

  var config = window.ZEROCASH_CONFIG || {};
  var btn = document.getElementById("wbtn");
  var status = document.getElementById("wstat");
  if (!btn) return;

  window.ZerocashWallet = { formatAddress: formatAddress };

  if (config.walletConnectEnabled === false) {
    btn.disabled = true;
    btn.title = "Wallet connection is not available yet";
    return;
  }

  var account = null;
  var listening = false;

  function provider() {
    return window.ethereum || null;
  }

  function setStatus(html) {
    if (!status) return;
    if (html) {
      status.innerHTML = html;
      status.hidden = false;
    } else {
      status.textContent = "";
      status.hidden = true;
    }
  }

  function showConnected() {
    btn.textContent = formatAddress(account);
    btn.classList.add("on");
    btn.title = account + " — click to disconnect";
    setStatus("Wallet connected — mint opens soon.");
    // "ok" marks the one green status accent in the stylesheet.
    if (status) status.classList.add("ok");
  }

  function showDisconnected(messageHtml) {
    account = null;
    btn.textContent = "Connect Wallet";
    btn.classList.remove("on");
    btn.title = "Connect your wallet";
    if (status) status.classList.remove("ok");
    setStatus(messageHtml || "");
  }

  function refreshFromWallet() {
    var eth = provider();
    if (!eth || !account) return;
    eth
      .request({ method: "eth_accounts" })
      .then(function (accounts) {
        if (accounts && accounts[0]) {
          account = accounts[0];
          showConnected();
        } else {
          showDisconnected();
        }
      })
      .catch(function () {
        /* Keep the current display if the lookup fails. */
      });
  }

  function listenToWallet(eth) {
    if (listening || !eth || typeof eth.on !== "function") return;
    listening = true;
    eth.on("accountsChanged", function (accounts) {
      if (accounts && accounts[0]) {
        account = accounts[0];
        showConnected();
      } else {
        showDisconnected();
      }
    });
    // The launch chain is not decided yet, so a chain change never
    // blocks or redirects anything — the display simply refreshes.
    eth.on("chainChanged", function () {
      refreshFromWallet();
    });
  }

  function connect() {
    var eth = provider();
    if (!eth) {
      showDisconnected(
        'No wallet detected. Install <a href="https://metamask.io/download/" target="_blank" rel="noopener">MetaMask</a> to connect your wallet.'
      );
      return;
    }
    listenToWallet(eth);
    btn.disabled = true;
    btn.textContent = "Connecting…";
    eth
      .request({ method: "eth_requestAccounts" })
      .then(function (accounts) {
        btn.disabled = false;
        if (accounts && accounts[0]) {
          account = accounts[0];
          showConnected();
        } else {
          showDisconnected("No account selected. Unlock your wallet and try again.");
        }
      })
      .catch(function (err) {
        btn.disabled = false;
        if (err && err.code === 4001) {
          showDisconnected("Connection request rejected in your wallet.");
        } else {
          showDisconnected("Could not connect your wallet. Please try again.");
        }
      });
  }

  btn.addEventListener("click", function () {
    if (account) {
      // A regular dApp cannot truly disconnect a wallet; this resets
      // the site's own state and display, nothing more.
      showDisconnected();
    } else {
      connect();
    }
  });

  function init() {
    var eth = provider();
    if (!eth) return;
    listenToWallet(eth);
    // Silently restore a connection the visitor already approved.
    eth
      .request({ method: "eth_accounts" })
      .then(function (accounts) {
        if (accounts && accounts[0] && !account) {
          account = accounts[0];
          showConnected();
        }
      })
      .catch(function () {
        /* No approved account yet — the button stays as it is. */
      });
  }

  init();
  // Some wallets inject window.ethereum after the page has loaded.
  window.addEventListener("ethereum#initialized", init, { once: true });
})();
