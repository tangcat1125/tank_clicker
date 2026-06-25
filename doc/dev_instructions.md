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
  - **Tactical Radar Addition**: Implemented a dynamic quarter-circle radar in the bottom-right corner of the canvas.
- **Files Modified**: [play.html](file:///D:/Codex/tank_clicker/play.html) (Backed up as `backup/20260623_142500_play.html` before editing).

### Map Boundary, Circular Radar Overhaul & Item Powerups (2026-06-23)
- **Problem**: 
  1. No map boundaries existed, allowing the player to wander off infinitely.
  2. The radar was restricted to a quarter-circle showing only the top-left direction.
  3. Radar enemy indicator dots did not differentiate between unit sizes.
  4. There were no in-game pickup items to recover health or grant temporary powerups.
- **Solution**:
  - **Map Boundary limits**: Enforced strict map bounds at `(0, 0)` to `(2000, 2000)`, physical blocking and clamping the player tank. Styled the boundaries with double-line glowing neon borders and bounded the ground grids.
  - **Circular Radar Overhaul**: Upgraded the radar to a full 360-degree circle positioned in the bottom-right corner (center `(width - 110, height - 110)`, radius `85px`). Plotted player in the center, and scaled enemy dot sizes according to unit size (Small: 2.5px, Medium: 4.5px, Large: 6.5px, Boss: 9px star).
  - **Item Powerups & Custom Visual States**:
    - Periodically spawns items every 12 seconds in bounds: Health Box (green box, heals +50 HP/Shield), Invincibility Star (yellow star, immune to all damage for 10s, draws a yellow aura), and Flying Zero (cyan circle "0", flying float for 10s).
    - Added custom state rendering: flying scale 1.3x and offset ground drop shadows, and invincibility golden aura wave ring.
    - Implemented state-based bullet filtering (invincibility filters all bullets; flying status filters small/large enemy bullets, medium and Boss bullets still hit).
- **Files Modified**: [play.html](file:///D:/Codex/tank_clicker/play.html) (Backed up as `backup/20260623_142500_play.html` and `backup/20260623_142500_play.html` equivalents).

### Homing Missile Boundary Bouncing & Map Size Expansion (2026-06-23)
- **Problem**: 
  1. Homing missiles (type: 'missile') flew off or hit boundaries and got deleted instantly without bouncing, which reduced their combat utility.
  2. The combat arena felt too cramped for high-difficulty levels.
- **Solution**:
  - **Homing Missile Boundary Bouncing**: Added boundary collision logic for player tracking missiles. When they hit any map boundary, they reverse velocity on the respective axis, retarget (set `target = null` to select the closest target dynamically), and trigger a neon spark effect and bounce sound.
  - **Bounce Limit**: Each missile can bounce up to 3 times before being destroyed.
  - **Missile Decay & Range Protection**: Added a lifetime decay of 8s to prevent missiles from bouncing forever when no enemies are present, and increased their clean-up distance threshold to 4500px to prevent deletion while bouncing at the far edges of the map.
  - **Map Expansion**: Expanded the `MAP_BOUNDS` from 3000x3000 to 4000x4000.
  - **Player Centering**: Initialized the starting position and target coords of the player tank to the center of the expanded map `(2000, 2000)` inside both player definition and `initGame()`.
- **Files Modified**: [play.html](file:///D:/Codex/tank_clicker/play.html) (Backed up as `backup/play_backup_before_missile_bounce.html`).

### Level Selection Overhaul (2026-06-23)
- **Problem**: In the previous design, levels had to be unlocked sequentially one by one, preventing players from selecting or testing high-difficulty levels (levels 2, 3, 4) from the start.
- **Solution**:
  - **Open Selection for Levels 1–4**: Configured default `unlockedLevels` fallback value in both `index.html` and `play.html` to `4` instead of `1`. This unlocks levels 1, 2, 3, and 4 immediately upon first load or after progress resets.
  - **Locked Last Level (Level 5)**: Kept level 5 locked by default. Level 5 is unlocked only after completing level 4 (final boss).
  - **Dynamic Progression**: Beating level 4 sets `tank_unlocked_levels` to `5`, unlocking the final boss card and rendering `5 / 5` on the interface.
- **Files Modified**: 
  - [index.html](file:///D:/Codex/tank_clicker/index.html) (Backed up as `backup/index_backup_before_four_levels.html`)
  - [play.html](file:///D:/Codex/tank_clicker/play.html) (Backed up as `backup/play_backup_before_four_levels.html`)

### Map Selector Redesign, Responsive Layout & Operations Manual (2026-06-23)
- **Problem**: 
  1. The level selector layout was text-only and lacked visual connection with the game bosses.
  2. The instruction list occupied too much vertical space on the main menu.
  3. No English operation guidelines existed for global players.
- **Solution**:
  - **Doodle Map Integration**: Copied the campaign doodle map (`level_map.jpg`) to `cardbank/` and placed it as a faded background (`opacity: 0.18`) on `index.html`.
  - **Interactive Landscape Selection**: In landscape view (aspect-ratio >= 1.15), rendered a centered 16:9 interactive map panel with glowing hotspot markers over each level boss (zombie tank, mustache train, spider robot, green dragon, lava dragon). Hovering over a node displays a premium glassmorphic tooltip with stats, boss info, stars, and a play button.
  - **Portrait Mobile Fallback**: In portrait view, automatically hides the interactive map and switches to the vertical list of level cards for mobile-friendly operation.
  - **Tactical Operations Manual**: Extracted all gameplay, control, gesture skill matrix, and item descriptions, and compiled them into a separate premium, standalone English operations manual webpage `manual.html`.
  - **Instruction Button**: Placed a small, glowing button `📖 TACTICAL MANUAL (EN)` in the left panel of `index.html` to load the English operations manual.
- **Files Created**: 
  - [manual.html](file:///D:/Codex/tank_clicker/manual.html) [NEW]
- **Files Modified**: 
  - [index.html](file:///D:/Codex/tank_clicker/index.html) (Backed up as `backup/index_backup_before_four_levels.html` and versions thereafter)

### Enforcing Level 5 Cleared-All-First Lock (2026-06-23)
- **Problem**: In the previous level progression, Level 5 (final Boss) unlocked simply when Level 4 was beaten, regardless of whether the player had cleared Levels 1, 2, and 3. This bypassed the core level progression design.
- **Solution**:
  - **Individual Level Cleared Tracking**: Created a `tank_cleared_levels` array in `localStorage` to save individual level completion IDs (e.g. `[1, 2, 3, 4]`).
  - **Cleared-All Unlock Logic**: Modified both `index.html` and `play.html` to check if all first four levels `[1, 2, 3, 4]` exist inside `tank_cleared_levels`.
  - **Level 5 Unlock Enforced**: Level 5 now remains strictly locked until all levels 1 to 4 are successfully completed.
  - **Backup Compatibility**: Included `tank_cleared_levels` inside the JSON save file exporter and importer routines.
- **Files Modified**:
  - [index.html](file:///D:/Codex/tank_clicker/index.html)
  - [play.html](file:///D:/Codex/tank_clicker/play.html)

### Level 5 Unlock Security & Progress Visualisation Fix (2026-06-23)
- **Problem**: 
  1. No validation existed in `play.html` to prevent direct bypass (e.g. manually entering `play.html?level=5` in the address bar).
  2. Legacy save files (only possessing `tank_unlocked_levels` without `tank_cleared_levels`) would find Level 5 locked, breaking backward compatibility.
  3. The level selector index had no visual distinction showing which levels were cleared, making it hard to see which of the 1–4 levels still needed to be completed.
  4. Tooltips displayed generic text `🔒 戰術鎖定 (請通關前一關)` instead of indicating the specific requirement of clearing all 4 levels.
- **Solution**:
  - **Direct URL Bypass Prevention**: Added a check on load in `play.html` to alert and redirect the player back to `index.html` if they try to access a locked level.
  - **Legacy Progress Migration**: Added check-on-load inside `index.html` that automatically migrates legacy save states (pre-populating `tank_cleared_levels` with `[1, 2, 3, 4]` if `tank_unlocked_levels` is `5`).
  - **Visual Clear Badges & Checkmarks**:
    - level cards now show a green `🏆 已通關` badge instead of `⚔️ 戰線已開闢` if completed.
    - map nodes now render a small green check mark badge `✓` in their top-right corner if completed.
    - Tooltips on map nodes display either `🏆 戰役已通關` or `⚔️ 戰線已開闢 (未通關)`.
    - Tooltip on locked Level 5 node displays `🔒 戰術鎖定 (需前四關全過)`.
  - **Detailed Statistics**: Split the single "解鎖關卡" row in the left statistics panel into "戰役通關進度" (actual completions, e.g. `2 / 5`) and "戰術解鎖關卡" (available choices, e.g. `4 / 5` or `5 / 5`).
- **Files Modified**:
  - [index.html](file:///D:/Codex/tank_clicker/index.html)
  - [play.html](file:///D:/Codex/tank_clicker/play.html)

### Trophy Boss Shop & Orbiting Companions & English Realignment (2026-06-23)
- **Problem**: 
  1. The "Reset campaign progress" button was raw and basic, lacking high satisfaction.
  2. Defeated bosses had no post-defeat combat utility or collection value.
  3. Cardbank directory subfolders had Chinese names (like `our tank`) and Chinese filenames with spaces, violating the clean English-naming requirement.
- **Solution**:
  - **Trophy Boss Shop Modals**: Replaced the progress reset button with a premium "戰利品魔王商店 (Boss Shop)" button. Defeated bosses can be purchased using chips (scrap) and opened in an interactive carousel artwork gallery.
  - **Summonable Orbiting Companions**: Purchased bosses now automatically spawn as mini-companions orbiting the player tank during combat.
    - **Shielding Interception**: They intercept and absorb enemy bullets, taking damage to protect the player tank.
    - **Reconstruction Cooldown**: If their HP drops to 0, they enter a 20-second reconstruction cooldown, displaying as translucent ghosts next to the player with a countdown timer.
    - **Scaled-Down Weapon Fire**: They automatically fire weaker versions of their native boss projectile patterns (9-way spread, 3-way dense, 12-way ring, 5-way spread, 16-way rotating ring) colored in their theme colors to attack enemies.
  - **English Asset Realignment**: Renamed all folders and files inside `cardbank/` to strictly English names (e.g. `our tank` -> `player_tank`, levels `1`-`5` -> `boss_1` to `boss_5`, `att` -> `skills`, and renamed filenames to format `boss_X_art_Y.png`).
  - **Image Manifest Generator**: Implemented a python script `generate_manifest.py` that generates `image_manifest.js` to dynamically load concept art files inside the index page.
- **Files Created**:
  - [image_manifest.js](file:///D:/Codex/tank_clicker/cardbank/image_manifest.js) [NEW]
- **Files Modified**:
  - [index.html](file:///D:/Codex/tank_clicker/index.html)
  - [play.html](file:///D:/Codex/tank_clicker/play.html)
  - [dev_instructions.md](file:///D:/Codex/tank_clicker/doc/dev_instructions.md)

### Tactical Clicker Tune: Player Model, Battlefield Glow & Tier Burst Fire (2026-06-25)
- **Problem**: After the moving-castle experiment, the active `play.html` needed to be brought back to the original clicker branch, and a few polished visual details were still missing from the current tank version.
- **Solution**:
  - **Player Model Refinement**: Kept the clicker tank card style, but added a stronger armored highlight for the player, plus a tier-scaled breathing effect so the main tank feels more alive.
  - **Battlefield Style Upgrade**: Reaffirmed the deep forest-green ground and added a soft tactical glow around the player to make the battlefield feel more focused and readable.
  - **Attack Feel Upgrade**: Upgraded `shootBullet()` into a tier-based burst shot system. Tier 1 fires one shell, Tier 2 fires a tighter double burst, and Tier 3 fires a wider triple burst with stronger muzzle flash and impact rings.
- **Files Modified**:
  - [play.html](file:///D:/Codex/tank_clicker/play.html)
  - [doc/dev_instructions.md](file:///D:/Codex/tank_clicker/doc/dev_instructions.md)
