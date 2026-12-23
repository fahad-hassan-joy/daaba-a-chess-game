# ♟️ Daaba Chess

**A lightweight, feature-rich, browser-based chess game.**

🌐 **Live Demo:** [Play Daaba Chess](https://fahad-hassan-joy.github.io/daaba-a-chess-game/)

Play against a computer, challenge a friend on the same device, or connect two devices using WebRTC peer-to-peer multiplayer.

No account. No backend. No database. No installation required.

---

## ✨ Features

### ♟️ Chess Gameplay
- **Play vs Computer:** Play against a local chess AI with five difficulty levels, from Beginner to Expert.
- **Same Device Mode:** Two players can play on one screen.
- **Peer-to-Peer Multiplayer:** Connect two devices using WebRTC and exchange moves directly.
- **Full Chess Rules:** Castling, en passant, pawn promotion, check, checkmate, stalemate, and draw detection.
- **Move History:** Review previous moves with undo and redo controls.
- **Chess Clock:** Play with a chess timer.
- **Move Hints:** Get assistance when deciding your next move.

### 🤖 Computer AI
- Local chess engine using minimax search.
- Alpha-beta pruning to improve search efficiency.
- Move ordering and quiescence search.
- Positional evaluation for better decision-making.
- Five selectable difficulty levels.

*Note: This is a lightweight browser-based chess engine, not Stockfish.*

### 🧩 Puzzle Training
- Practice tactical chess positions.
- Solve mate-in-one challenges.
- Get hints when you need help.
- Reveal solutions and move to the next puzzle.

*The current version includes a small starter puzzle collection.*

### 📚 Opening Explorer
Explore popular chess openings and practice their main lines.

Currently included:
- Italian Game
- Ruy Lopez
- Sicilian Defense
- French Defense
- Caro-Kann Defense
- Queen's Gambit
- King's Indian Defense
- English Opening
- Scotch Game
- London System

Select an opening to load its moves onto the board and continue playing.

*This is a curated opening collection, not a complete searchable opening database.*

### 📊 Chess Analysis
- Review played moves.
- Compare moves against alternative candidate moves.
- Identify possible inaccuracies, mistakes, and blunders.
- Evaluate positions using the local chess search engine.

*Analysis classifications are heuristic estimates, not official Stockfish evaluations.*

### 🎨 Customization
- Choose preset board themes.
- Customize light and dark square colors.
- Change highlight colors.
- Save theme preferences automatically.
- Enjoy scalable SVG chess pieces and responsive layouts.

### 💾 Local Game Management
- Save and resume games.
- Import and export PGN.
- Load positions using FEN.
- Export and restore JSON backups.
- Track basic local game statistics.

---

## 🚀 Getting Started

### Option 1: Run Locally

1. Download or clone the repository.
2. Extract the project folder.
3. Open `index.html` in a modern web browser.

### Option 2: Run Using a Local Server

Open a terminal inside the project folder and run:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

### Option 3: Deploy with GitHub Pages

1. Upload the complete project folder to a GitHub repository.
2. Open repository Settings.
3. Navigate to Pages.
4. Select your deployment branch and folder.
5. Save and open the generated website URL.

**Important:** Keep all project files together when deploying.

---

## 📡 Peer-to-Peer Multiplayer

Daaba supports direct device-to-device gameplay using WebRTC.

### How to Connect

1. Connect both devices to the same Wi-Fi network or hotspot.
2. Open the Hotspot / Online section on both devices.
3. Player 1 selects **Create Game**.
4. Share the generated connection code with Player 2.
5. Player 2 selects **Join Game**, enters the code, and generates a reply code.
6. Send the reply code back to Player 1.
7. Player 1 enters the reply code and selects **Connect**.

Once connected:
- Player 1 controls White.
- Player 2 controls Black.
- Moves are exchanged through a WebRTC data channel.

**Network note:** WebRTC connectivity depends on browser support and network configuration. Some networks require internet access for STUN connectivity. Certain hotspots may also block device-to-device communication through AP Isolation.

---

## 📂 Project Structure

```text
daaba-upgrade/
│
├── index.html
│   └── Main page structure, controls and chess piece artwork
│
├── style.css
│   └── Layout, board styling, responsive design and themes
│
├── script.js
│   └── Core chess gameplay, AI and multiplayer logic
│
├── upgrade.js
│   └── Gameplay enhancements and additional controls
│
├── extras.js
│   └── Puzzle Training, Opening Explorer, Analysis,
│       local saves, PGN/FEN tools and statistics
│
├── README.md
│   └── Project documentation
│
├── PIECE-ARTWORK.txt
│   └── Chess artwork information
│
└── ASSET-NOTICE.txt
    └── Asset and attribution information
```

---

## 🛠️ Built With

- **HTML5** — Page structure.
- **CSS3** — Styling, responsive layouts and themes.
- **Vanilla JavaScript** — Game logic and interactions.
- **[chess.js](https://github.com/jhlywa/chess.js)** — Chess move generation, validation and game rules.
- **WebRTC Data Channels** — Peer-to-peer multiplayer.
- **LocalStorage** — Local game saves, settings and statistics.

---

## 🔒 Privacy & Architecture

Daaba is designed to work without a traditional backend.

- No user registration or login.
- No PHP or Node.js server.
- No database required.
- Game saves and preferences are stored locally in the browser.
- JSON backups can be exported and restored manually.
- Multiplayer uses WebRTC peer-to-peer connections.

**Important technical limitations:**

- The current chess.js dependency loads from a CDN, so an internet connection is required to load the game library.
- WebRTC connectivity may require internet/STUN access depending on the network.
- Local saves do not automatically synchronize between devices.
- Global leaderboards, cloud accounts and online puzzle databases are not included.

---

## 🗺️ Future Improvements

Potential future enhancements:

- [ ] Larger puzzle database with multiple difficulty levels.
- [ ] Advanced opening database and position search.
- [ ] Stockfish-powered chess analysis.
- [ ] Stronger AI with deeper search.
- [ ] PGN game library and searchable game history.
- [ ] Progressive Web App (PWA) and complete offline support.
- [ ] More chess themes and piece styles.
- [ ] Advanced player statistics and performance tracking.

---

## 📜 License

Add your preferred open-source license here before distributing the project.

---

**Daaba Chess — Play. Learn. Improve.** ♟️
