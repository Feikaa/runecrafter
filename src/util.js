// Shared helpers used across sections.

// Set while a page reload has been requested that must NOT write the
// in-memory state back to localStorage (reset / prestige), so the
// "save on close" handler doesn't undo what was just written.
let skipSave = false;

export function reloadWithoutSaving() {
    skipSave = true;
    window.location.reload();
}

export function isSaveSkipped() {
    return skipSave;
}

// Reads a value for the current mode's save slot. Values are stored as JSON
// where possible; a few legacy keys were stored as raw strings.
export function loadValue(key, suffix, fallback) {
    const raw = localStorage.getItem(key + suffix);
    if (raw === null || raw === undefined) return fallback;
    let value;
    try {
        value = JSON.parse(raw);
    } catch (e) {
        value = raw;
    }
    if (typeof fallback === "boolean") return value === true;
    return value || fallback;
}

// RuneScape-style stack formatting: 99,999 / 100K / 10M
export function formatStack(n) {
    n = Math.floor(n || 0);
    if (n < 100000) return n.toLocaleString();
    if (n < 10000000) return Math.floor(n / 1000) + "K";
    if (n < 10000000000) return Math.floor(n / 1000000) + "M";
    return Math.floor(n / 1000000000) + "B";
}

// RuneScape-style stack colours: yellow < 100K, white < 10M, green >= 10M
export function stackColor(n) {
    if (n < 100000) return "#ffff00";
    if (n < 10000000) return "#ffffff";
    return "#00ff80";
}

export function formatNumber(n) {
    return Math.floor(n || 0).toLocaleString();
}

// XP multiplier for each essence type.
export const ESSENCE_XP = {
    rune_essence: 1,
    daeyalt_essence: 1.5,
    dark_essence: 2,
};

// Of two essence types, the one that gives less XP (used for mixed pouches,
// so pouch essence can never be "upgraded" by switching type).
export function lowerEssence(a, b) {
    if (!a) return b;
    if (!b) return a;
    return (ESSENCE_XP[a] || 1) <= (ESSENCE_XP[b] || 1) ? a : b;
}
