# ♟️ Daaba

A lightweight, browser-based chess game. Play against a computer opponent, share one device with a friend, or connect two phones directly over a hotspot or Wi-Fi. **No account, no backend, no install.**

---

## ✨ Features

- 🤖 **Play vs Computer:** Choose your side (White or Black) and one of three difficulty levels. The AI uses **minimax search with alpha-beta pruning**.
- 📱 **Same Device Mode:** Two players take turns on one screen.
- 📡 **Peer-to-Peer Multiplayer:** Connect two devices over a local hotspot or Wi-Fi using **WebRTC**. Players exchange a short pairing code, and moves travel directly between the devices.
- 🎨 **Customizable Board Colors:** Pick a preset theme or choose your own light squares, dark squares, and highlight color. Preferences are saved automatically in your browser.
- ⚖️ **Full Chess Rules:** Castling, en passant, pawn promotion, check, checkmate, and draw detection, powered by `chess.js`.
- 📐 **Responsive Design:** Works seamlessly on phones, tablets, and desktops, with crisp scalable SVG pieces.

---

## 🚀 Getting Started

Clone the repository and open `index.html` in your browser:

```bash
git clone <your-repo-url>
cd daaba
```

> **Note:** Peer-to-peer play uses WebRTC, which requires a secure context (`https://` or `localhost`). Host the folder on GitHub Pages, or serve it locally:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

---

## 📶 Playing Over a Hotspot

1. 📲 Connect both devices to the **same hotspot or Wi-Fi network**.
2. 🗂️ Open the **Hotspot / Online** tab on both devices.
3. 🔑 **Player 1** selects **Create Game** and sends the generated code to Player 2.
4. 🔗 **Player 2** selects **Join Game**, pastes the code, and sends back the generated reply code.
5. ✅ **Player 1** pastes the reply code and selects **Connect**.

- **Player 1** plays **White** ♔ and **Player 2** plays **Black** ♚.
- ⚠️ *Tip:* Some mobile hotspots enable "AP Isolation," which blocks devices from talking to each other. If connection fails, use **Same Device Mode** instead.

---
## 📸 Screenshots
![daaba a chess game Screenshot 1](<Screenshot of daaba a chess game .png>)
![daaba a chess game Screenshot 2](<Screenshot of daaba a chess game (2).png>)

## 📂 Project Structure

```text
daaba/
├── index.html   # Page structure and SVG chess piece definitions
├── style.css    # Layout, responsive board, and theme styles
└── script.js    # Game logic, Minimax AI, theming, and WebRTC pairing
```

---

## 🛠️ Built With

- 🌐 **HTML5, CSS3 & Vanilla JavaScript**
- ♟️ **[chess.js](https://github.com/jhlywa/chess.js)** — Move generation, validation, and game state rules
- 🔌 **WebRTC Data Channels** — Serverless peer-to-peer multiplayer

---

## 🗺️ Roadmap

- [ ] 📜 Move history and PGN game export
- [ ] ⏱️ Customizable chess clock / timer
- [ ] 👑 Piece selection modal for pawn promotion
- [ ] 📴 Offline support as a Progressive Web App (PWA)
