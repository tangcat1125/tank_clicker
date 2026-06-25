/**
 * 3D Grid Tank Clicker - Card Bank / Game Configurations
 * Shared game data for levels, upgrades, and enemy stats.
 */
window.GameData = {
    LEVELS: [
        {
            id: 1,
            name: "Rust Plains",
            stars: 1,
            bossName: "Rust Plains Boss",
            desc: "A dusty frontier with weak enemies and a light armored boss.",
            targetScrap: 100,
            bossHp: 300,
            bgColor: "from-blue-900/60 to-slate-900/90",
            borderColor: "border-blue-500",
            glowColor: "rgba(59, 130, 246, 0.5)",
            modifier: { skillCooldownMultiplier: 1.0 }
        },
        {
            id: 2,
            name: "Forest Circuit",
            stars: 2,
            bossName: "Forest Circuit Boss",
            desc: "Faster spawns and a sturdier boss pattern await here.",
            targetScrap: 250,
            bossHp: 800,
            bgColor: "from-green-900/60 to-slate-900/90",
            borderColor: "border-green-500",
            glowColor: "rgba(16, 185, 129, 0.5)",
            modifier: { skillCooldownMultiplier: 1.0 }
        },
        {
            id: 3,
            name: "Cinder Yard",
            stars: 3,
            bossName: "Cinder Yard Boss",
            desc: "A hot battlefield with tougher enemies and more pressure.",
            targetScrap: 600,
            bossHp: 2000,
            bgColor: "from-orange-900/60 to-slate-900/90",
            borderColor: "border-orange-500",
            glowColor: "rgba(249, 115, 22, 0.5)",
            modifier: { skillCooldownMultiplier: 1.0 }
        },
        {
            id: 4,
            name: "Shadow Foundry",
            stars: 4,
            bossName: "Shadow Foundry Boss",
            desc: "Armor-heavy threats and a much longer fight ahead.",
            targetScrap: 1200,
            bossHp: 5000,
            bgColor: "from-purple-900/60 to-slate-900/90",
            borderColor: "border-purple-500",
            glowColor: "rgba(139, 92, 246, 0.5)",
            modifier: { skillCooldownMultiplier: 2.0 }
        },
        {
            id: 5,
            name: "Inferno Core",
            stars: 5,
            bossName: "Inferno Core Boss",
            desc: "The final stage. Expect chaos, speed, and a massive boss fight.",
            targetScrap: 3000,
            bossHp: 12000,
            bgColor: "from-red-900/60 to-slate-900/90",
            borderColor: "border-red-500",
            glowColor: "rgba(239, 68, 68, 0.5)",
            modifier: { skillCooldownMultiplier: 1.0 }
        }
    ],

    UPGRADES: {
        clickDamage: {
            id: "clickDamage",
            name: "Click Damage",
            icon: "DMG",
            baseCost: 15,
            costMultiplier: 1.45,
            desc: "Increase damage dealt by each manual click.",
            getValue: (lvl) => 10 + lvl * 8,
            getDisplayValue: (lvl) => `${10 + lvl * 8} damage`
        },
        fireRate: {
            id: "fireRate",
            name: "Fire Rate",
            icon: "FIR",
            baseCost: 30,
            costMultiplier: 1.5,
            desc: "Reduce automatic fire delay.",
            getValue: (lvl) => {
                if (lvl === 0) return 0;
                return Math.max(100, 1000 - (lvl - 1) * 120);
            },
            getDisplayValue: (lvl) => lvl === 0 ? "disabled" : `every ${(Math.max(100, 1000 - (lvl - 1) * 120) / 1000).toFixed(2)}s`
        },
        critMatrix: {
            id: "critMatrix",
            name: "Crit Matrix",
            icon: "CRT",
            baseCost: 40,
            costMultiplier: 1.55,
            desc: "Unlock stronger critical hits with higher chance and multiplier.",
            getValue: (lvl) => ({
                chance: Math.min(0.75, 0.05 + lvl * 0.05),
                mult: 2.0 + lvl * 0.25
            }),
            getDisplayValue: (lvl) => `chance ${(Math.min(75, 5 + lvl * 5))}% | x${(2.0 + lvl * 0.25).toFixed(2)}`
        },
        shieldGenerator: {
            id: "shieldGenerator",
            name: "Shield Generator",
            icon: "SHD",
            baseCost: 50,
            costMultiplier: 1.4,
            desc: "Gain more shield capacity and better regeneration.",
            getValue: (lvl) => ({
                maxShield: lvl * 50,
                regen: lvl * 2
            }),
            getDisplayValue: (lvl) => lvl === 0 ? "disabled" : `shield ${lvl * 50} (+${lvl * 2}/s)`
        },
        autoDrone: {
            id: "autoDrone",
            name: "Auto Drone",
            icon: "DRN",
            baseCost: 80,
            costMultiplier: 1.65,
            desc: "Deploy one more support drone each level.",
            getValue: (lvl) => lvl,
            getDisplayValue: (lvl) => `${lvl} drones`
        }
    },

    ENEMIES: {
        small: {
            name: "Scout",
            radius: 18,
            speed: 1.4,
            hp: 10,
            score: 1,
            color: "#ef4444",
            shootInterval: 2200,
            bulletDamage: 4,
            bulletSpeed: 5,
            bulletRadius: 6
        },
        medium: {
            name: "Striker",
            radius: 35,
            speed: 0.8,
            hp: 30,
            score: 3,
            color: "#dc2626",
            shootInterval: 2800,
            bulletDamage: 12,
            bulletSpeed: 6,
            bulletRadius: 10
        },
        large: {
            name: "Bulwark",
            radius: 55,
            speed: 0.4,
            hp: 75,
            score: 8,
            color: "#991b1b",
            shootInterval: 4000,
            bulletDamage: 20,
            bulletSpeed: 4,
            bulletRadius: 12
        },
        boss: {
            radius: 80,
            speed: 0.3,
            color: "#e11d48",
            shootInterval: 1800
        }
    }
};
