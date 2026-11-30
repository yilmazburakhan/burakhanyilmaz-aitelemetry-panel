# SEN0415 Advanced Web Programming - Final Project

**Student:** Burakhan Yılmaz  
**Student ID:** 2200005240  
**Course:** SEN0415 Advanced Web Programming (İstanbul Kültür University)  
**Plugin ID:** `burakhanyilmaz-aitelemetry-panel`  

---

## 🎯 Bonus Points Claim Sheet

| Category | Claimed Feature & Technical Implementation | Weight |
| :--- | :--- | :--- |
| **Mandatory Core** | Custom React/TypeScript Grafana Panel Plugin displaying *"Developed by Burakhan Yılmaz - SEN0415 Final Project"* | **90%** |
| **Panel Ops** | Interactive color picker, Line/Area chart mode switch, Z-Score sensitivity slider, dynamic SVG rendering | **+15** |
| **Live WebSocket** | Real-time tick-by-tick BTC/USDT price streaming via native browser WebSocket (`wss://stream.binance.com`) | **+5** |
| **Client-Side AI** | Zero-latency in-browser Z-Score statistical anomaly detection and linear regression trend forecasting | **+10** |
| **Documentation** | Comprehensive project README with architectural overview, setup steps, and bonus claim table | **+1** |
| **Automated Tests** | Unit test suite verifying Z-Score anomaly detection and trend forecasting via Jest (`3 passed`) | **+1** |
| **Public GitHub** | Clean, well-structured public GitHub repository with commit history | **+1** |
| **Video Demo** | Walkthrough demonstration video published on YouTube | **+1** |
| **VBB (Very Big Bonus)** | 100% local, zero-cost mathematical AI engine operating in real time without external paid API dependencies | **Top Qualitative Tier** |

---

## 🧠 Architecture & Key Modules

* **`src/components/SimplePanel.tsx`**: Main React panel container handling responsive SVG charting, live WebSocket state updates, visual anomaly radar markers, and mandatory developer attribution.
* **`src/utils/aiEngine.ts`**: Pure TypeScript `ClientAiEngine` implementing standard deviation / Z-score outlier detection and least-squares linear regression for next-step trend prediction (`UPWARD`, `DOWNWARD`, `STABLE`).
* **`src/utils/websocketService.ts`**: `LiveWebSocketFeed` manager connecting to Binance's public WebSocket stream with automatic cleanup on unmount or toggle.
* **`src/module.ts` & `src/types.ts`**: Grafana panel options builder exposing real-time controls in the right-hand editor drawer.
* **`src/utils/aiEngine.test.ts`**: Jest unit tests validating spike detection, trend forecasting, and edge-case handling.

---

## 🚀 Setup & Running Instructions

1. **Install dependencies:**
   ```bash
   npm install

   ## 🔗 Submission Links

* **GitHub Repository:** https://github.com/yilmazburakhan/burakhanyilmaz-aitelemetry-panel
* **YouTube Demo Video:** https://youtu.be/RfPZjGlAOno
