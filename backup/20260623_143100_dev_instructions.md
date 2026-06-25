# Developer Instruction Log - Juicy Tank Clicker

This document details the development instructions, prompts, files generated, and code features for the Juicy Tank Clicker game.

## Development Context & Prompts

### Original User Prompt
> 現在我要做一個爽感十足的點擊遊戲，請讀一下這個程式碼。
> (Attached prototype code containing Canvas top-down shooter, screen shake, grid, base tank drawing, enemies, and gestures: Firewall, Tornado, Lightning, Homing Missiles)

### Target Folder Structure
The user requested a strict separation of concerns into the following structure under `D:\Codex\tank_clicker`:
- `index`: Level selection page.
- `play`: Game arena page.
- `cardbank`: Data definitions, assets, and configurations.
- `backup`: Directory for preserving files before modification or deletion.
- `doc`: Development logs, original commands, and program descriptions (this file).

---

## File Manifest & Functionality

### 1. `D:\Codex\tank_clicker\doc\dev_instructions.md` (This File)
- **Role**: Developer handbook.
- **Function**: Explains architecture, history of prompts, and functional specifications of modules.

### 2. `D:\Codex\tank_clicker\cardbank\game_data.js`
- **Role**: Shared Configuration Bank.
- **Function**: Contains settings for:
  - **Levels**: Level numbers, boss titles, health values, grid sizes, difficulty multipliers, and theme colors.
  - **Upgrades**: Costs, math formulas, and descriptions for stats like Tap Damage, Reload Rate, Automated Turrets, Crit Rate, and Shield Charge.
  - **Enemies**: Speed, HP, sizes, colors, and firing behaviors for Small, Medium, Large, and Boss enemies.

### 3. `D:\Codex\tank_clicker\index.html`
- **Role**: Main Portal & Level Selector.
- **Function**: 
  - Dynamic visual design using Tailwind CSS with glassmorphic cards, glowing neon headers, and animated background particles.
  - Star-rating display representing difficulty.
  - Integration with `localStorage` to check unlocked levels, upgrade items purchased, and highest scrap collected.
  - Direct routing to gameplay (`play.html?level=N`).
  - Clear data button to reset all states.

### 4. `D:\Codex\tank_clicker\play.html`
- **Role**: Gameplay Arena.
- **Function**:
  - Full-screen high-performance 2D Canvas engine.
  - Synthesized Sound System: Dynamic audio generators via `AudioContext` (Web Audio API) for retro shoot, hit, explosion, level-up, and BGM loops (no external files needed!).
  - "Juice" enhancements:
    - **Floating Damage Numbers**: Bouncing text fading over time. Yellow/red text for critical hits.
    - **Post-Impact Frame Freeze (Hit Stop)**: Briefly halts updates when massive damage is dealt, emphasizing punchiness.
    - **Screen Shake & Flash**: Direct spatial offsets and flash overlays on hits, skills, and boss spawns.
    - **Rich Particles**: Spark trails from bullets, glowing debris from explosions, booster exhaust, and neon trails following mouse gestures.
  - Upgrades Shop Panel: In-game shop drawer allowing players to trade collected scrap for weapon and armor upgrades.
  - Multi-Gesture System: Swipe up (Firewall), spiral (Tornado), triple tap (Homing missiles), long press (EMP shock).

### 5. `D:\Codex\tank_clicker\backup/`
- **Role**: File revision vault.
- **Function**: Pre-modified file versions are archived here when code edits are needed.

---

## Recent Updates & Modifications

### Player-Enemy Physical Blocking & Damage Adjustments (2026-06-23)
- **Problem**: Accidental tank collisions with fast-moving swarm enemies caused abrupt deaths, reducing satisfying flow.
- **Solution**:
  - Implemented **Physical Push-Out & Sliding**: The player tank cannot overlap with any enemy unit. If the tank comes within the collision radius (`enemy.radius + 30`), it is pushed back along the angle of contact, allowing the tank to slide smoothly around enemies rather than crashing through them.
  - **Removed Contact Damage**: Completely disabled HP/Shield reduction from direct body contact with enemies. The player only takes damage from enemy projectiles and Boss special bullets.
- **Files Modified**: [play.html](file:///D:/Codex/tank_clicker/play.html) (Backed up as `backup/20260623_140200_play.html` before editing).

### Player Movement Speed Slowdown (2026-06-23)
- **Problem**: Tank moved too fast, causing frantic screen navigation and high tension/stress during bullet-dodge.
- **Solution**:
  - Decreased baseline tank movement speed `player.speed` from `1.8` to `1.1`.
  - Gives players more time to aim, use gestures, dodge bullet hells comfortably, and enjoy the idle drones/clicks at a relaxing, therapeutic pace.
- **Files Modified**: [play.html](file:///D:/Codex/tank_clicker/play.html) (Backed up as `backup/20260623_140400_play.html` before editing).

### Camera Initialization Fix & 3D Tank Graphics (2026-06-23)
- **Problem**: 
  1. The player was invisible upon loading `play.html` because the camera defaults to `(0, 0)` while the player starts at `(1000, 1000)`. Centering only occurs in the `PLAYING` state, but the game starts in the `INTRO` state, causing the player to be off-screen.
  2. The original tank drawing was flat 2D.
- **Solution**:
  - **Camera Fix**: Centered the camera on the player directly inside `initGame()`, ensuring the player is visible immediately when `play.html` loads.
  - **3D Tank Graphics**: Replaced the 2D canvas code in `drawPlayer()` with layered, volumetric drawings (dual-layer tracks, 3D extruded chassis side walls, highlighted top face bevels, and cylinder-extruded turret and barrels with custom radial gradients).
- **Files Modified**: [play.html](file:///D:/Codex/tank_clicker/play.html) (Backed up as `backup/20260623_140700_play.html` before editing).

### Retro Arcade Color Themes & Compatibility Improvements (2026-06-23)
- **Problem**: 
  1. The game area was pitch black and invisible because the original grid lines were faint blue (`0.08` opacity) on a black background, and the green tank blended in completely.
  2. Potential JavaScript crashes due to browser compatibility with `roundRect`.
  3. Camera was still off-center because `canvas.width` was `0` during early initialization and never recalculated during `INTRO` state.
- **Solution**:
  - **Color Palette Update**: Set ground background to `#052e16` (Deep forest green), grid lines to `rgba(52, 211, 153, 0.25)` (Glowing emerald green), styled player tank in white and silver shades, and updated enemy configurations in `game_data.js` to shades of red.
  - **Browser Compatibility**: Introduced custom `drawRoundRect` and `strokeRoundRect` helper paths using standard `arcTo` elements to prevent errors in older browsers.
  - **Camera Fix**: Added auto-camera positioning to the beginning of the `draw()` loop to guarantee the viewport is centered on the player in all game states.
- **Files Modified**: 
  - [play.html](file:///D:/Codex/tank_clicker/play.html) (Backed up as `backup/20260623_140900_play.html` before editing)
  - [game_data.js](file:///D:/Codex/tank_clicker/cardbank/game_data.js) (Backed up as `backup/20260623_140900_game_data.js` before editing)

### Rendering Layer Restructure (2026-06-23)
- **Problem**: Code organization inside the `draw()` rendering loop was unstructured, making it hard to manage depth sorting of entities.
- **Solution**:
  - Divided the canvas drawing pipeline into three clearly commented layer blocks:
    1. **Bottom Layer (Ground)**: Deep forest green background clear and emerald grid lines.
    2. **Middle Layer (Combat)**: Player tank (white), drones, enemies (red), trails, bullets, particles, and floating text (all camera-translated).
    3. **Top Layer (HUD & Screen FX)**: Full screen flashes and absolute DOM overlay interface cards.
- **Files Modified**: [play.html](file:///D:/Codex/tank_clicker/play.html) (Backed up as `backup/20260623_141200_play.html` before editing).

### Syntax Error & Black Screen Resolution (2026-06-23)
- **Problem**: A syntax error (missing closing brace `}` in the nested boss attack patterns of the `update(dt)` function) caused script parsing to fail completely, resulting in a black screen.
- **Solution**:
  - Added the missing closing brace `}` for the `else if (levelId === 5)` / `else if (e.isBoss)` statement to close the block correctly.
  - Verified compilation using the Node.js syntax checker script.
- **Files Modified**: [play.html](file:///D:/Codex/tank_clicker/play.html) (Backed up as `backup/20260623_141500_play.html` before editing).

### Enemy Health Rebalancing & Boss Timer Adjustment (2026-06-23)
- **Problem**: 
  1. Base health for small (20), medium (75), and large (200) enemies was too high for a starting player with 10 click damage, causing clicking fatigue and excessive difficulty.
  2. Boss health was set too high (Level 1 Boss: 800 HP).
  3. The Boss spawned after only 15 seconds, preventing the player from earning enough scrap to buy initial upgrades.
- **Solution**:
  - **Rebalanced Enemy HPs**: Reduced small enemy HP to 10 (1 shot to kill at start), medium to 30 (3 shots), and large to 75 (8 shots).
  - **Rebalanced Boss HPs**: Lowered Level 1 Boss HP to 300, and scaled other level bosses accordingly (Level 2: 800, Level 3: 2000, Level 4: 5000, Level 5: 12000).
  - **Adjusted Boss Spawn Timer**: Extended the time before the Boss spawns from 15 seconds to 45 seconds to give the player ample time to gather scrap and upgrade their tank.
- **Files Modified**: 
  - [game_data.js](file:///D:/Codex/tank_clicker/cardbank/game_data.js) (Backed up as `backup/20260623_141800_game_data.js`)
  - [play.html](file:///D:/Codex/tank_clicker/play.html) (Backed up as `backup/20260623_142200_play.html`)

### HUD Panel Scaling & Tactical Radar Feature (2026-06-23)
- **Problem**: 
  1. The top-left (Level details & core) and top-right (Shield, HP & Boss progress) panels were too small and hard to read during gameplay.
  2. The player lacked a tactical map or radar to spot off-screen enemies or track the Boss direction.
- **Solution**:
  - **HUD UI Scaling**: Doubled the width and padding of both HUD panels (setting minimum width to 280px/w-80), increased header and metric font sizes, and thickened the progress bars (HP/Shield height to h-5, Boss progress to h-3.5) for improved clarity and readability.
  - **Tactical Radar Addition**: Implemented a dynamic quarter-circle radar in the bottom-right corner of the canvas. The radar features:
    - Glowing cyan grid rings and radial dividers representing relative distance.
    - A rotating sweep animation with retro vector fading trails.
    - Real-time coordinates displaying the player (at bottom-right origin), regular enemies (red dots), and the Boss (gold star).
- **Files Modified**: [play.html](file:///D:/Codex/tank_clicker/play.html) (Backed up as `backup/20260623_142500_play.html` before editing).




