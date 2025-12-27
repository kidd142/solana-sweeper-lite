# 🧹 Solana Sweeper Lite (Asset Recovery Tool)

**A lightweight, open-source tool to recover assets (SOL & Tokens) from compromised or old Solana wallets.**

![Solana](https://img.shields.io/badge/Solana-Mainnet-green) ![License](https://img.shields.io/badge/License-MIT-blue)

## ⚠️ Disclaimer
This tool is for **educational and asset recovery purposes only**. Use it to sweep your own old wallets or recover funds from compromised keys. The author is not responsible for any misuse.

## 🌟 Features (Lite Version)
- [x] **Auto Sweep SOL:** Transfers Native SOL to your destination wallet.
- [x] **Simple Input:** Reads private keys from `keys.txt`.

## 🚀 How to Use
1. **Clone this repo:**
   ```bash
   git clone https://github.com/kidd142/solana-sweeper-lite.git
   cd solana-sweeper-lite
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Configure:**
   Create a `.env` file:
   ```env
   RPC_URL=https://api.mainnet-beta.solana.com
   DESTINATION_WALLET=YourWalletAddressHere
   ```

4. **Add Keys:**
   Create `keys.txt` and paste private keys (Base58), one per line.

5. **Run:**
   ```bash
   npm start
   ```

## 📸 Terminal Preview

```text
> node index.js

[14:30:05] [INFO] === SOLANA SWEEPER LITE v1.0 ===
[14:30:05] [INFO] GitHub Public Release
[14:30:06] [INFO] Scanning: 5Hk3g2...
[14:30:06] [SUCCESS] Assets Found! SOL: 0.052 | Tokens: 12
[14:30:06] [TIP] [UPGRADE] Found 12 tokens. Rent Recovery is disabled in LITE version. Buy PRO to recover ~0.024 SOL.
[14:30:06] [INFO] Sending transaction via Standard RPC...
[14:30:08] [SUCCESS] Success! Tx: https://solscan.io/tx/4gX9...z8kL
[14:30:09] [INFO] Scanning: 9Xj2m1...
[14:30:10] [WARN] Wallet empty. Skipping.
[14:30:12] [ERROR] Failed: 429 Too Many Requests (Rate Limit). Buy PRO version for specialized RPC & Jito.
```

---

## ⚡ Need More Power? (PRO Version)

This LITE version uses standard RPC connection which is limited by speed (rate-limits) and cannot handle front-running attacks.

### 📊 Feature Comparison

| Feature | 🟢 LITE (Free) | 🔴 PRO (Paid) |
| :--- | :---: | :---: |
| **Speed** | Standard (2-5s) | **Jito Bundles (0.1s)** |
| **Success Rate** | ~60% (Congestion) | **99.9% (Guaranteed)** |
| **Rent Recovery** | ❌ No | **✅ Claim ~0.002 SOL per Token** |
| **Throughput** | 1 Wallet/sec | **Batch Scan (100+ Wallets/sec)** |
| **Token Sweep** | ❌ SOL Only | **✅ All SPL Tokens + 2022** |
| **Anti-Frontrun** | ❌ Vulnerable | **✅ MEV Protected** |

**🔥 UPGRADE TO PRO VERSION v2.8 INCLUDES:**
*   **🏎️ Jito MEV Bundles:** 100% Land Rate. Bypasses congestion. Anti-Frontrun.
*   **♻️ Rent Recovery:** Auto-close empty/junk token accounts to recover 0.002 SOL per account (Free Money).
*   **🔓 Nonce Withdraw:** Unlock funds trapped in Nonce Accounts (Owner 111... Data 80 bytes).
*   **🛡️ Priority Fee Calculator:** Auto-adjust fees to win block space.

**[Contact me on Telegram for PRO Access]**
**@Kidd142**

---

## ☕ Support

