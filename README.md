Team Member/s Name:
OSIC, MICA JANE MAY R.

The Alchemist's Fortune Slot Altar

🔮 Project Theme
**Theme:** Fantasy / Alchemy / Magic
This project is an interactive, web-based slot machine game styled as a magical artifact. Players act as alchemists, using their "Mana Reserves" to cast spells (place bets) and align mystical artifacts like Elixirs, Spellbooks, and Crystals to extract raw mana.

---

## ✨ Features Implemented

### 🖥️ User Interface & Layout
* **Three-Panel Dashboard:** A main central slot cabinet flanked by a "Formula Ledger" (payout guide) and a "Runic Archive" (system logs/status).
* **Responsive Design:** Automatically scales down and collapses into a vertical layout for smaller desktop windows, tablets, and mobile devices.
* **Immersive Styling:** Features an animated, math-driven drifting neon background (`driftArcane`) and glowing UI elements.

### ⚙️ Core Game Mechanics
* **Staggered Reel Spinning:** Reels spin and stop one after the other (at 600ms intervals) to build suspense.
* **Dynamic Betting System:** Players can choose to bet 1x Mana, 5x Mana, or use the "OVERCHARGE" max bet option (up to 10 Mana).
* **Win/Loss Logic:** The game automatically checks the three center symbols[cite: 2]. Winning triggers specific multipliers based on the item:
  * Elixir Trio: 30x Bet
  * Spellbook Trio: 20x Bet
  * Crystal Trio: 10x Bet
* **Game Over State:** If Mana drops below 1, the player enters a "catatonic state," locking the controls.

### 🎨 Visual & Audio Feedback
* **Audio System:** Fully integrated sound effects for spinning, winning, losing, and jackpots, alongside an ambient background track that can be toggled on/off.
* **Particle System:** A custom math-driven emoji explosion (using runes like ⚡, ✨, 🔮) triggers upon a successful alchemy extraction.
* **Floating Text:** RPG-style floating damage/heal numbers appear to show Mana deductions and additions over the screen.
* **Screen Shake:** The entire slot cabinet violently shakes when the player selects "Overcharge" or wins a payout.
* **Modal Rewards:** A popup modal appears upon winning, pausing the game until the player clicks "Collect Reward" to animate their newly acquired Mana.