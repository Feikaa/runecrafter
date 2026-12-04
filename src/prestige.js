// Prestige rewards (guardian stones), Guardians of the Rift style:
// - XP from elemental altars (air, earth, water, fire and combination runes)
//   earns elemental stones; XP from catalytic altars (cosmic, astral, law,
//   blood, wrath) earns catalytic stones. Ourania XP is split by the runes rolled.
// - Stones follow a curve on your LIFETIME XP of each kind, so each stone needs
//   a bit more XP than the last. Prestiging pays out the stones earned since the
//   last prestige, so prestiging early or late adds up to the same total.
// - Reaching level milestones during a run gives bonus stones of both kinds.

// Tuning knobs
// Prestige needs level 99, so every run is a full run and the level
// milestones below can't be farmed by resetting early.
export const PRESTIGE_LEVEL = 99;     // level needed (this run) to prestige
export const BOOST_PER_STONE = 2;     // permanent % XP & runes per stone earned
export const STONE_XP = 250000;       // lifetime XP of one kind for the first stone
export const MILESTONES = [            // [level, bonus stones of each kind]
    [50, 1],
    [75, 1],
    [92, 1],
    [99, 2],
    [126, 5],
];

// Total stones earned from `xp` lifetime XP of one kind: n stones need n² × STONE_XP.
export function stonesForXp(xp) {
    return Math.floor(Math.sqrt(Math.max(0, xp) / STONE_XP));
}

// Lifetime XP needed for the next stone after `xp`.
export function nextStoneXp(xp) {
    const n = stonesForXp(xp) + 1;
    return n * n * STONE_XP;
}

// OSRS XP needed for a level (works past 99 for virtual levels, up to 126).
const LEVEL_XP = [0, 0];
{
    let points = 0;
    for (let lvl = 1; lvl < 126; lvl++) {
        points += Math.floor(lvl + 300 * Math.pow(2, lvl / 7));
        LEVEL_XP[lvl + 1] = Math.floor(points / 4);
    }
}

export function xpForLevel(level) {
    return LEVEL_XP[Math.min(126, Math.max(1, level))];
}

// Level for an XP amount, including virtual levels above 99 (max 126).
export function virtualLevel(xp) {
    let lvl = 1;
    while (lvl < 126 && xp >= LEVEL_XP[lvl + 1]) lvl++;
    return lvl;
}

// Lifetime XP of each kind at the last prestige (stored per mode).
export function loadPrestigeXp(suffix) {
    try {
        const v = JSON.parse(localStorage.getItem("prestigexp" + suffix));
        if (v && typeof v === "object") return { elemental: v.elemental || 0, catalytic: v.catalytic || 0 };
    } catch (e) { /* fall through */ }
    return { elemental: 0, catalytic: 0 };
}

export function savePrestigeXp(suffix, xp) {
    localStorage.setItem("prestigexp" + suffix, JSON.stringify(xp));
}

// What prestiging right now would give.
// stats: lifetime stats ({ xpElemental, xpCatalytic }), last: loadPrestigeXp(),
// runXp: this run's total XP (for milestone levels).
export function prestigeReward(stats, last, runXp) {
    const lifetime = { elemental: stats.xpElemental || 0, catalytic: stats.xpCatalytic || 0 };
    const level = virtualLevel(runXp);
    const milestones = MILESTONES.filter(([lvl]) => level >= lvl);
    const bonus = milestones.reduce((sum, [, n]) => sum + n, 0);
    const fromXp = {
        elemental: Math.max(0, stonesForXp(lifetime.elemental) - stonesForXp(last.elemental)),
        catalytic: Math.max(0, stonesForXp(lifetime.catalytic) - stonesForXp(last.catalytic)),
    };
    return {
        level,
        canPrestige: level >= PRESTIGE_LEVEL,
        lifetime,
        runXp: {
            elemental: Math.max(0, lifetime.elemental - last.elemental),
            catalytic: Math.max(0, lifetime.catalytic - last.catalytic),
        },
        fromXp,
        milestones,
        bonus,
        elemental: fromXp.elemental + bonus,
        catalytic: fromXp.catalytic + bonus,
        next: { elemental: nextStoneXp(lifetime.elemental), catalytic: nextStoneXp(lifetime.catalytic) },
    };
}
