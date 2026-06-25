/**
 * 3D Grid Tank Clicker - Card Bank / Game Configurations
 * Shared game data configuration for levels, upgrades, and enemies.
 */
window.GameData = {
    // 關卡設定
    LEVELS: [
        {
            id: 1,
            name: "巨型散射坦克",
            stars: 1,
            bossName: "巨型散射坦克",
            desc: "入門關卡。敵軍首腦是一台笨重的重型坦克，主要發射扇形散彈。請注意利用走位與龍捲風清兵！",
            targetScrap: 100,
            bossHp: 800,
            bgColor: "from-blue-900/60 to-slate-900/90",
            borderColor: "border-blue-500",
            glowColor: "rgba(59, 130, 246, 0.5)",
            modifier: { skillCooldownMultiplier: 1.0 }
        },
        {
            id: 2,
            name: "武裝裝甲火車",
            stars: 2,
            bossName: "武裝裝甲火車",
            desc: "敵方鐵道防線。魔王移動軌跡詭異，且會進行極速直線連射。建議用落雷麻痺它後全力輸出！",
            targetScrap: 250,
            bossHp: 2000,
            bgColor: "from-green-900/60 to-slate-900/90",
            borderColor: "border-green-500",
            glowColor: "rgba(16, 185, 129, 0.5)",
            modifier: { skillCooldownMultiplier: 1.0 }
        },
        {
            id: 3,
            name: "巨型四足機甲",
            stars: 3,
            bossName: "巨型四足機甲",
            desc: "鋼鐵壁壘。該魔王防禦力極高，血量極厚，且在半血後會開啟防護罩，需要高頻點擊以擊碎護盾！",
            targetScrap: 600,
            bossHp: 5000,
            bgColor: "from-orange-900/60 to-slate-900/90",
            borderColor: "border-orange-500",
            glowColor: "rgba(249, 115, 22, 0.5)",
            modifier: { skillCooldownMultiplier: 1.0 }
        },
        {
            id: 4,
            name: "殭屍龍 (技能封印)",
            stars: 4,
            bossName: "殭屍龍",
            desc: "生化威脅。關卡中瀰漫死靈毒霧，在此關卡中手勢技能的冷卻時間翻倍。請依靠升級後的火力和無人機度過難關！",
            targetScrap: 1200,
            bossHp: 10000,
            bgColor: "from-purple-900/60 to-slate-900/90",
            borderColor: "border-purple-500",
            glowColor: "rgba(139, 92, 246, 0.5)",
            modifier: { skillCooldownMultiplier: 2.0 }
        },
        {
            id: 5,
            name: "三頭魔龍 (無敵毀滅)",
            stars: 5,
            bossName: "三頭魔龍",
            desc: "終極決戰。魔龍擁有三個頭，能同時噴吐追蹤火球與大範圍雷射，具備多個階段。使出你所有的升級與神級手勢吧！",
            targetScrap: 3000,
            bossHp: 25000,
            bgColor: "from-red-900/60 to-slate-900/90",
            borderColor: "border-red-500",
            glowColor: "rgba(239, 68, 68, 0.5)",
            modifier: { skillCooldownMultiplier: 1.0 }
        }
    ],

    // 升級項目設定
    UPGRADES: {
        clickDamage: {
            id: "clickDamage",
            name: "主砲威力 (點擊傷害)",
            icon: "💥",
            baseCost: 15,
            costMultiplier: 1.45,
            desc: "提升點擊發射子彈的基礎傷害。",
            getValue: (lvl) => 10 + lvl * 8,
            getDisplayValue: (lvl) => `${10 + lvl * 8} 點`
        },
        fireRate: {
            id: "fireRate",
            name: "裝填系統 (自動開火)",
            icon: "⚡",
            baseCost: 30,
            costMultiplier: 1.5,
            desc: "降低自動射擊間隔。高等級能解鎖瘋狂連射！",
            getValue: (lvl) => {
                if (lvl === 0) return 0; // 0級不自動射擊
                return Math.max(100, 1000 - (lvl - 1) * 120); // 毫秒/發
            },
            getDisplayValue: (lvl) => lvl === 0 ? "未解鎖" : `每 ${(Math.max(100, 1000 - (lvl - 1) * 120)/1000).toFixed(2)} 秒/發`
        },
        critMatrix: {
            id: "critMatrix",
            name: "暴擊核心 (機率/傷害)",
            icon: "🎯",
            baseCost: 40,
            costMultiplier: 1.55,
            desc: "提升子彈暴擊機率與暴擊倍率（黃/紅字漂浮數字）。",
            getValue: (lvl) => {
                return {
                    chance: Math.min(0.75, 0.05 + lvl * 0.05), // 最高 75%
                    mult: 2.0 + lvl * 0.25 // 初始 2倍，每級+0.25
                };
            },
            getDisplayValue: (lvl) => `機率: ${(Math.min(75, 5 + lvl * 5))}% | 倍率: ${(2.0 + lvl * 0.25).toFixed(2)}x`
        },
        shieldGenerator: {
            id: "shieldGenerator",
            name: "能量護盾 (防禦減傷)",
            icon: "🛡️",
            baseCost: 50,
            costMultiplier: 1.4,
            desc: "產生可吸收傷害的電漿護盾。吸收值會緩慢自動回復。",
            getValue: (lvl) => {
                return {
                    maxShield: lvl * 50,
                    regen: lvl * 2 // 每秒回復
                };
            },
            getDisplayValue: (lvl) => lvl === 0 ? "未解鎖" : `護盾值: ${lvl * 50} (回復: +${lvl * 2}/秒)`
        },
        autoDrone: {
            id: "autoDrone",
            name: "支援無人機 (自動攻擊)",
            icon: "🛸",
            baseCost: 80,
            costMultiplier: 1.65,
            desc: "召喚圍繞坦克旋轉的小型無人機，自動鎖定最近敵人開火。",
            getValue: (lvl) => lvl, // 無人機數量
            getDisplayValue: (lvl) => `${lvl} 機`
        }
    },

    // 敵人設定
    ENEMIES: {
        small: {
            name: "偵察蜂 (步兵)",
            radius: 18,
            speed: 1.4,
            hp: 20,
            score: 1,
            color: "#ef4444", // 亮紅
            shootInterval: 2200,
            bulletDamage: 4,
            bulletSpeed: 5,
            bulletRadius: 6
        },
        medium: {
            name: "重裝突擊車 (中型)",
            radius: 35,
            speed: 0.8,
            hp: 75,
            score: 3,
            color: "#dc2626", // 紅
            shootInterval: 2800,
            bulletDamage: 12,
            bulletSpeed: 6,
            bulletRadius: 10
        },
        large: {
            name: "浮游母艦 (大型)",
            radius: 55,
            speed: 0.4,
            hp: 200,
            score: 8,
            color: "#991b1b", // 暗紅
            shootInterval: 4000,
            bulletDamage: 20,
            bulletSpeed: 4,
            bulletRadius: 12
        },
        boss: {
            radius: 80,
            speed: 0.3,
            color: "#e11d48", // 鮮紅/桃紅
            shootInterval: 1800
        }
    }
};
