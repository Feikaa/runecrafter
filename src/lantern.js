// Abyssal lantern (Guardians of the Rift reward). Bought in the Rift Shop and
// upgraded through the logs in OSRS Firemaking order; it stays through prestige.
// Each level unlocks a log, and you pick which one is lit (switching is free).
// Only the effects that work outside GOTR carry over, plus redwood's "oak"
// effect standing in for double GOTR points (here: XP toward prestige stones).
import lanternIcon from "./icons/abyssal_lantern.png";
import willowIcon from "./icons/abyssal_lantern_willow.png";
import blisterwoodIcon from "./icons/abyssal_lantern_blisterwood.png";
import magicIcon from "./icons/abyssal_lantern_magic.png";
import redwoodIcon from "./icons/abyssal_lantern_redwood.png";

export const LANTERN_ICON = lanternIcon;

// Rift Shop price of each lantern level as [elemental, catalytic] stones.
export const LANTERN_PRICES = [[2, 2], [4, 4], [6, 6], [10, 10]];

// In unlock order: level 1 = willow ... level 4 = redwood.
export const LANTERN_LOGS = [
    {
        key: "willow", name: "Willow logs", icon: willowIcon,
        effect: "+5% runes crafted",
        mult: () => 1.05,
    },
    {
        key: "blisterwood", name: "Blisterwood logs", icon: blisterwoodIcon,
        effect: "+20% blood runes crafted",
        mult: (rune) => (rune === "blood" ? 1.2 : 1),
    },
    {
        key: "magic", name: "Magic logs", icon: magicIcon,
        effect: "+10% runes crafted",
        mult: () => 1.1,
    },
    {
        key: "redwood", name: "Redwood logs", icon: redwoodIcon,
        effect: "+5% runes crafted, and a 5% chance per craft to double the XP that counts toward prestige stones",
        mult: () => 1.05,
        stoneXpChance: 0.05,
    },
];

export function lanternLog(key) {
    return LANTERN_LOGS.find((l) => l.key === key) || null;
}

// Rune multiplier from the lit log (base runes only, not extract bonuses).
export function lanternMult(key, rune) {
    const log = lanternLog(key);
    return log ? log.mult(rune) : 1;
}
