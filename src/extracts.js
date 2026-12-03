// Runic extracts (from the Scar essence mine in OSRS).
// Mine tainted essence chunks at the Scar, refine the tainted essence into
// extracts, and each essence you craft uses one matching extract for a flat
// number of bonus runes. Bonus runes give no XP and ignore every multiplier,
// so they help the in-run economy without touching prestige stones.
// Extracts, tainted essence and Scar access all reset on prestige.
import warpedIcon from "./icons/warped_extract.png";
import twistedIcon from "./icons/twisted_extract.png";
import mangledIcon from "./icons/mangled_extract.png";
import scarredIcon from "./icons/scarred_extract.png";
import taintedIcon from "./icons/tainted_essence_chunk.png";

export const TAINTED_ICON = taintedIcon;
export const TAINTED_PER_CHUNK = 5;      // each chunk mined is worth 5 tainted essence
export const TAINTED_PER_EXTRACT = 1;    // tainted essence used per extract
export const REFUND_RATE = 0.9;          // refunds return 90% of the rune fee

// Upgrades shop price to unlock the Scar: [rune, amount]
export const SCAR_COST = [["earth", 5000], ["water", 5000], ["cosmic", 2000]];

// bonus: extra runes per essence crafted. fee: runes paid per extract made.
// Tuned from scripted autoclicker runs on a mid-run save (~1.9 runes per essence):
// splitting clicks between tainted chunks and essence gives roughly +90% runes
// with warped and +70% with the others, for about 20-25% less XP.
export const EXTRACTS = {
    warped: {
        name: "Warped extract", icon: warpedIcon,
        runes: ["air", "earth", "water", "fire"],
        bonus: 3, fee: null,
    },
    twisted: {
        name: "Twisted extract", icon: twistedIcon,
        runes: ["cosmic", "dust", "mist", "mud", "smoke", "steam", "lava"],
        bonus: 2, fee: ["fire", 2],
    },
    mangled: {
        name: "Mangled extract", icon: mangledIcon,
        runes: ["astral", "law"],
        bonus: 2, fee: ["cosmic", 1],
    },
    scarred: {
        name: "Scarred extract", icon: scarredIcon,
        runes: ["blood", "wrath"],
        bonus: 2, fee: ["law", 1],
    },
};

export const EXTRACT_KEYS = Object.keys(EXTRACTS);

export function emptyExtracts() {
    return { warped: 0, twisted: 0, mangled: 0, scarred: 0 };
}

// Which extract works on a rune (or combination rune), if any.
export function extractFor(rune) {
    return EXTRACT_KEYS.find((k) => EXTRACTS[k].runes.includes(rune)) || null;
}
