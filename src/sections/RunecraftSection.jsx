import { Box, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Tooltip, Typography } from "@mui/material";
import airRune from "../icons/air_rune.png";
import earthRune from "../icons/earth_rune.png";
import waterRune from "../icons/water_rune.png";
import fireRune from "../icons/fire_rune.png";
import astralRune from "../icons/astral_rune.png";
import lawRune from "../icons/law_rune.webp";
import bloodRune from "../icons/blood_rune.png";
import wrathRune from "../icons/wrath_rune.png";
import mistRune from "../icons/mist_rune.png";
import dustRune from "../icons/dust_rune.png";
import mudRune from "../icons/mud_rune.png";
import smokeRune from "../icons/smoke_rune.png";
import steamRune from "../icons/steam_rune.png";
import lavaRune from "../icons/lava_rune.png";
import AirOrb from "../icons/air_orb.png";
import EarthOrb from "../icons/earth_orb.png";
import WaterOrb from "../icons/water_orb.png";
import FireOrb from "../icons/fire_orb.png";
import AstralOrb from "../icons/astral_orb.png";
import LawOrb from "../icons/law_orb.png";
import BloodOrb from "../icons/blood_orb.png";
import WrathOrb from "../icons/wrath_orb.png";
import zmiAltar from "../icons/ourania_altar.png";
import airSmall from "../icons/air_rune_small.png";
import earthSmall from "../icons/earth_rune_small.png";
import waterSmall from "../icons/water_rune_small.png";
import fireSmall from "../icons/fire_rune_small.png";
import astralSmall from "../icons/astral_rune_small.png";
import lawSmall from "../icons/law_rune_small.png";
import bloodSmall from "../icons/blood_rune_small.png";
import wrathSmall from "../icons/wrath_rune_small.png";
import Battlestaff from "../icons/battlestaff.png";
import craftAudio from "../audio/craft.wav";
import React, { useCallback, useEffect, useState } from "react";
import LevelUpPopup, { ChatboxNotice } from "./LevelUpPopup";
import "../styles/RunecraftSection.scss";
import { formatNumber, ESSENCE_XP } from "../util";
import { playSound, preloadSound } from "../sound";

preloadSound(craftAudio);

// Cumulative XP needed for each level (index = level).
const LVLS = [0, 0, 83, 174, 276, 388, 512, 650, 801, 969, 1154, 1358, 1584, 1833, 2107, 2411, 2746, 3115, 3523, 3973, 4470, 5018, 5624, 6291, 7028, 7842,
    8740, 9730, 10824, 12031, 13363, 14833, 16456, 18247, 20224, 22406, 24815, 27473, 30408, 33648, 37224, 41171, 45529, 50339, 55649, 61512, 67983, 75127, 83014, 91721, 101333,
    111945, 123660, 136594, 150872, 166636, 184040, 203254, 224466, 247886, 273742, 302288, 333804, 368599, 407015, 449428, 496254, 547953, 605032, 668051, 737627, 814445, 899257, 992895, 1096278, 1210421,
    1336443, 1475581, 1629200, 1798808, 1986068, 2192818, 2421087, 2673114, 2951373, 3258594, 3597792, 3972294, 4385776, 4842295, 5346332, 5902831, 6517253, 7195629, 7944614, 8771558, 9684577, 10692629, 11805606, 13034431];

const EXTRA_LIST = [3, 9, 18, 30, 40];
const SMALL_ICONS = {
    air: airSmall, earth: earthSmall, water: waterSmall, fire: fireSmall,
    astral: astralSmall, law: lawSmall, blood: bloodSmall, wrath: wrathSmall,
};
const ELEMENTS = ["air", "earth", "water", "fire"];

// Basic altars: level requirement and base XP per essence.
const RUNES = {
    air:    { name: "Air",    lvl: 1,  xp: 5,  icon: airRune,    orb: AirOrb },
    earth:  { name: "Earth",  lvl: 9,  xp: 8,  icon: earthRune,  orb: EarthOrb },
    water:  { name: "Water",  lvl: 14, xp: 10, icon: waterRune,  orb: WaterOrb },
    fire:   { name: "Fire",   lvl: 27, xp: 12, icon: fireRune,   orb: FireOrb },
    astral: { name: "Astral", lvl: 40, xp: 15, icon: astralRune, orb: AstralOrb },
    law:    { name: "Law",    lvl: 54, xp: 19, icon: lawRune,    orb: LawOrb },
    blood:  { name: "Blood",  lvl: 77, xp: 24, icon: bloodRune,  orb: BloodOrb },
    wrath:  { name: "Wrath",  lvl: 95, xp: 30, icon: wrathRune,  orb: WrathOrb },
};

// Combination runes (with the Binding Necklace prestige upgrade).
const COMBOS = {
    dust:  { name: "Dust",  lvl: 1,  xp: 13, icon: dustRune,  parts: ["air", "earth"] },
    mist:  { name: "Mist",  lvl: 8,  xp: 15, icon: mistRune,  parts: ["air", "water"] },
    mud:   { name: "Mud",   lvl: 13, xp: 18, icon: mudRune,   parts: ["earth", "water"] },
    smoke: { name: "Smoke", lvl: 15, xp: 17, icon: smokeRune, parts: ["air", "fire"] },
    lava:  { name: "Lava",  lvl: 19, xp: 20, icon: lavaRune,  parts: ["earth", "fire"] },
    steam: { name: "Steam", lvl: 23, xp: 22, icon: steamRune, parts: ["water", "fire"] },
};

// Ourania altar roll tables: cumulative chance (out of 10000) of
// [wrath, blood, law, astral, fire, water, earth, air], by level bracket.
const OURANIA_ORDER = ["wrath", "blood", "law", "astral", "fire", "water", "earth", "air"];
const OURANIA = [
    [9,  [7, 30, 105, 400, 700, 1300, 2500, 10000]],
    [19, [9, 45, 145, 1000, 2200, 4600, 6700, 10000]],
    [29, [23, 110, 430, 3250, 4750, 6150, 7500, 10000]],
    [39, [60, 250, 1000, 5300, 6500, 7600, 8500, 10000]],
    [49, [120, 500, 2000, 6500, 7300, 8050, 8750, 10000]],
    [59, [250, 1300, 4150, 7000, 7700, 8350, 8950, 10000]],
    [69, [300, 1500, 4450, 7200, 7900, 8500, 9050, 10000]],
    [79, [700, 3500, 6200, 8300, 8700, 9100, 9400, 10000]],
    [89, [1000, 3900, 6300, 8400, 8900, 9300, 9600, 10000]],
    [Infinity, [2200, 5200, 7500, 9000, 9300, 9600, 9800, 10000]],
];

const ETHEREAL_DOUBLE_CHANCE = 0.05;
const INFINITY_DOUBLE_CHANCE = 0.07;

export default function RunecraftSection(props) {

    const {
        mute, mode, lvl, setLvl, pBoost, inventory, setInventory, totalxp, setTotalxp, setProgress,
        battlestaff, setBattlestaff, autoaltar, runename, ouraniaAltar, bloodEssence, setBloodEssence,
        pouch, extra, setExtra, ringofElements, ringCharge, setRingCharge,
        hat, top, bottom, boots, bonus, setBonus,
        lawOutfit, bloodOutfit, wrathOutfit, infinityOutfit,
        staff, setStaff, runecraftCape, combination, essenceType, eternal, pouchType, recordStats,
    } = props;

    const setters = {
        air: props.setAir, earth: props.setEarth, water: props.setWater, fire: props.setFire,
        astral: props.setAstral, law: props.setLaw, blood: props.setBlood, wrath: props.setWrath,
    };
    const runeLvls = {
        air: props.airLvl, earth: props.earthLvl, water: props.waterLvl, fire: props.fireLvl,
        astral: props.astralLvl, law: props.lawLvl, blood: props.bloodLvl, wrath: props.wrathLvl,
    };
    const gloves = { air: props.airGloves, earth: props.earthGloves, water: props.waterGloves, fire: props.fireGloves };
    const setGloves = { air: props.setAirGloves, earth: props.setEarthGloves, water: props.setWaterGloves, fire: props.setFireGloves };
    const orbs = {
        air: props.airOrb, earth: props.earthOrb, water: props.waterOrb, fire: props.fireOrb,
        astral: props.astralOrb, law: props.lawOrb, blood: props.bloodOrb, wrath: props.wrathOrb,
    };


    // Floating "+xp" text. `id` changes on every craft so the animation restarts.
    // `runes` lists every rune gained by the craft, e.g. [["air", 28], ["law", 3]].
    const [floatXp, setFloatXp] = useState({ altar: null, xp: 0, runes: [], id: 0 });

    const [levelUp, setLevelUp] = useState(null);
    const closeLevelUp = useCallback(() => setLevelUp(null), []);

    const [open, setOpen] = useState(false);
    const [type, setType] = useState("");

    // Battlestaff drop message: { found, total, id } or null.
    const [staffDrop, setStaffDrop] = useState(null);
    const closeStaffDrop = useCallback(() => setStaffDrop(null), []);

    const notifyBS = (found) => {
        setStaffDrop((d) => ({ found, total: battlestaff + found, id: (d ? d.id : 0) + 1 }));
    }

    useEffect(() => {
        setBonus(1 + ([hat, top, bottom, boots].reduce((a, f) => a + Math.ceil(f/2), 0) / 10))
        if (hat > 0 && top > 0 && bottom > 0 && boots > 0) {
            setBonus(1.6)
        }
    }, [hat, top, bottom, boots, setBonus])

    const etherealSets = [lawOutfit, bloodOutfit, wrathOutfit].filter(a => a === 5).length;
    const capacity = (pouch ? EXTRA_LIST[pouch - 1] : 0) + etherealSets * 2 + (infinityOutfit === 5 ? 6 : 0);

    const canCraft = (req) => runecraftCape === 2 || lvl + (runecraftCape === 1 ? 1 : 0) >= req;

    const runeMult = bonus * (1 + pBoost / 100);
    const outfitXpMult = (hat > 1 && top > 1 && bottom > 1 && boots > 1)
        ? 1.5
        : 1 + ([hat, top, bottom, boots].reduce((a, f) => a + Math.floor(f / 2), 0) / 10);

    // Runes gained by the craft currently being processed (shown in the floating drop).
    let crafted = {};

    function give(rune, amount) {
        const n = Math.floor(amount);
        if (n > 0) {
            setters[rune]((v) => v + n);
            crafted[rune] = (crafted[rune] || 0) + n;
        }
    }

    function essenceBoost() {
        // Average XP bonus over everything being crafted: each inventory slot uses
        // its own essence type, pouch essence uses the pouch's type.
        const count = inventory.length + extra;
        const total = inventory.reduce((sum, item) => sum + (ESSENCE_XP[item.props.item] || 1), 0)
            + extra * (ESSENCE_XP[pouchType || essenceType] || 1);
        let boost = count > 0 ? total / count : 1;
        if (eternal) boost *= 2;
        return boost;
    }

    function rollBattlestaff() {
        const rolls = infinityOutfit === 5 ? 2 : 1;
        let found = 0;
        for (let i = 0; i < rolls; i++) {
            if (Math.random() < 0.001) found++;
        }
        if (found > 0) {
            setBattlestaff((b) => b + found);
            notifyBS(found);
            if (recordStats) recordStats({ battlestaves: found });
        }
    }

    // Uses up to `amt` charges from a glove and returns the XP multiplier they give.
    function spendGloves(element, amt) {
        const used = Math.min(gloves[element] || 0, amt);
        if (used > 0) setGloves[element]((g) => Math.max(0, g - used));
        return 1 + used / amt;
    }

    function rollDouble(rune) {
        const outfit = { law: lawOutfit, blood: bloodOutfit, wrath: wrathOutfit }[rune];
        return (infinityOutfit === 5 && Math.random() < INFINITY_DOUBLE_CHANCE) || (outfit === 5 && Math.random() < ETHEREAL_DOUBLE_CHANCE);
    }

    // Ethereal outfits: 10% of runes crafted are also given as law / blood / wrath.
    function etherealBonus(rune, amt) {
        const share = amt * runeMult * 0.1;
        if (lawOutfit === 5 && rune !== "law") give("law", share);
        if (bloodOutfit === 5 && rune !== "blood") give("blood", share);
        if (wrathOutfit === 5 && rune !== "wrath") give("wrath", share);
    }

    function addXp(altar, amount) {
        const gained = Math.floor(amount);
        if (gained <= 0) return;
        setTotalxp((t) => t + gained);
        const runes = Object.entries(crafted);
        setFloatXp((f) => ({ altar, xp: gained, runes, id: f.id + 1 }));
        if (recordStats) recordStats({ runes: { ...crafted }, xp: gained, crafts: 1 });
    }

    function craftRune(rune, amt) {
        if (amt <= 0) return;
        crafted = {};
        rollBattlestaff();
        if (!mute) playSound(craftAudio, 0.1);
        let boost = essenceBoost();

        if (rune === "ourania") {
            craftOurania(amt, boost);
            return;
        }

        let xpbase = RUNES[rune].xp;
        let produced = amt * runeMult * (1 + 0.1 * runeLvls[rune]);

        if (ELEMENTS.includes(rune)) {
            xpbase *= spendGloves(rune, amt);
            if (ringofElements) {
                const charged = Math.min(ringCharge, amt);
                produced *= 1 + charged / amt;
                boost *= 1 + charged / amt;
                if (charged > 0) setRingCharge((c) => Math.max(0, c - charged));
            }
        }

        if ((rune === "law" || rune === "blood" || rune === "wrath") && rollDouble(rune)) {
            produced *= 2;
            xpbase *= 2;
        }

        if (rune === "blood" && bloodEssence > 0) {
            const used = Math.min(bloodEssence, amt);
            produced *= 1 + (0.5 * used) / amt;
            xpbase *= 1 + (0.5 * used) / amt;
            setBloodEssence((b) => Math.max(0, b - used));
        }

        give(rune, produced);
        etherealBonus(rune, amt);
        addXp(rune, xpbase * amt * boost * (1 + pBoost / 100) * outfitXpMult);
    }

    function craftOurania(amt, boost) {
        const chances = OURANIA.find(([max]) => lvl <= max)[1];
        const rolled = {};
        OURANIA_ORDER.forEach((r) => { rolled[r] = 0; });
        for (let i = 0; i < amt; i++) {
            const roll = Math.floor(Math.random() * 10000);
            const idx = chances.findIndex((c) => roll < c);
            rolled[OURANIA_ORDER[idx]] += 1;
        }

        let bloodXp = RUNES.blood.xp;
        let bloodMult = 1;
        if (bloodEssence > 0 && rolled.blood > 0) {
            const used = Math.min(bloodEssence, rolled.blood);
            bloodMult = 1 + (0.5 * used) / rolled.blood;
            bloodXp *= bloodMult;
            setBloodEssence((b) => Math.max(0, b - used));
        }

        let xpTotal = 0;
        for (const r of OURANIA_ORDER) {
            const mult = r === "blood" ? bloodMult : 1;
            give(r, rolled[r] * runeMult * (1 + 0.1 * runeLvls[r]) * mult);
            xpTotal += (r === "blood" ? bloodXp : RUNES[r].xp) * rolled[r];
        }
        etherealBonus("ourania", amt);
        addXp("ourania", xpTotal * boost * 1.7 * (1 + pBoost / 100) * outfitXpMult);
    }

    function craftCombination(rune, amt) {
        if (amt <= 0) return;
        crafted = {};
        rollBattlestaff();
        if (!mute) playSound(craftAudio, 0.1);
        let boost = essenceBoost();
        const [a, b] = COMBOS[rune].parts;

        // Gloves of the first element are used first, then the second.
        let xpbase = COMBOS[rune].xp;
        if (gloves[a] > 0) {
            xpbase *= spendGloves(a, amt);
        } else if (gloves[b] > 0) {
            xpbase *= spendGloves(b, amt);
        }

        // The ring needs one charge per rune of each element.
        let ringMult = 1;
        if (ringofElements) {
            const charged = Math.min(Math.floor(ringCharge / 2), amt);
            ringMult = 1 + charged / amt;
            boost *= ringMult;
            if (charged > 0) setRingCharge((c) => Math.max(0, c - charged * 2));
        }

        give(a, amt * runeMult * (1 + 0.1 * runeLvls[a]) * ringMult);
        give(b, amt * runeMult * (1 + 0.1 * runeLvls[b]) * ringMult);
        etherealBonus(rune, amt);
        addXp(rune, xpbase * amt * boost * (1 + pBoost / 100) * outfitXpMult);
    }

    function craft(altar) {
        const amt = inventory.length + extra;
        if (amt <= 0) return;
        if (COMBOS[altar]) {
            craftCombination(altar, amt);
        } else {
            craftRune(altar, amt);
        }
        setInventory([]);
        // Infinity outfit: 5% chance to keep the essence in your pouches.
        if (!(infinityOutfit === 5 && Math.random() < 0.05)) {
            setExtra(0);
        }
    }

    // Level ups & progress bar
    useEffect(() => {
        let newLvl = lvl;
        while (newLvl < 99 && totalxp >= LVLS[newLvl + 1]) newLvl++;
        if (newLvl !== lvl) {
            setLvl(newLvl);
            setLevelUp((l) => ({ lvl: newLvl, id: (l ? l.id : 0) + 1 }));
        }
        const progress = newLvl >= 99 ? 100 : Math.floor(((totalxp - LVLS[newLvl]) / (LVLS[newLvl + 1] - LVLS[newLvl])) * 100);
        setProgress(Math.max(0, Math.min(100, progress)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [totalxp, lvl]);

    // Auto altar: craft as soon as inventory and pouches are full.
    useEffect(() => {
        if (inventory.length > 28) {
            setInventory(inventory.slice(0, 28));
            return;
        }
        if (extra > capacity) {
            setExtra(capacity);
            return;
        }
        if (autoaltar && runename !== "none" && inventory.length === 28 && extra === capacity) {
            if (COMBOS[runename]) {
                craftCombination(runename, inventory.length + extra);
            } else {
                craftRune(runename, inventory.length + extra);
            }
            setInventory([]);
            setExtra(0);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [inventory, extra, runename, capacity]);

    const empty = inventory.length + extra === 0;

    // Plain render function (not a component) so the cards aren't remounted on every render.
    function renderAltar({ id, name, icon, req, combo }) {
        const allowed = canCraft(req);
        const button = (
            <Button
                className="altar-button"
                variant="contained"
                color={allowed ? "success" : "error"}
                disabled={!allowed}
                onClick={() => craft(id)}
            >
                <img src={icon} alt="" width="50px" height="50px"></img>
                <span className="altar-name">{name}</span>
            </Button>
        );
        return (
            <div key={id} className={"altar" + (allowed ? "" : " locked") + (empty && allowed ? " idle" : "")}>
                <div className="xp-drop-area">
                    {floatXp.altar === id ?
                        <div key={floatXp.id} className="xp-drop" onAnimationEnd={() => setFloatXp((f) => f.id === floatXp.id ? { ...f, altar: null } : f)}>
                            <div className="rune-drops">
                                {floatXp.runes.map(([r, n]) => (
                                    <span key={r} className="rune-drop">+{formatNumber(n)}<img src={SMALL_ICONS[r]} alt={r}></img></span>
                                ))}
                            </div>
                            <div>+{formatNumber(floatXp.xp)} xp</div>
                        </div> : ""}
                </div>
                {combo ?
                    <Tooltip arrow placement="top" disableInteractive title={
                        <Typography>Combination: <img src={RUNES[combo[0]].icon} width="36px" height="36px" alt={combo[0]}></img><img src={RUNES[combo[1]].icon} width="36px" height="36px" alt={combo[1]}></img></Typography>
                    }><span>{button}</span></Tooltip>
                    : button}
                <div className="altar-req">{runecraftCape === 2 || req <= 1 ? " " : "Lvl " + req}</div>
            </div>
        );
    }

    const staffOptions = Object.keys(RUNES).filter((r) => orbs[r] && staff !== r && mode !== "zmi");

    return (
        <Box className="altars">
            <div className="chatbox-notices">
                <ChatboxNotice
                    notice={staffDrop}
                    onClose={closeStaffDrop}
                    icon={Battlestaff}
                    iconAlt="Battlestaff"
                    className="drop"
                    title={staffDrop && staffDrop.found > 1 ? `You find ${staffDrop.found} battlestaves!` : "You find a battlestaff!"}
                    body={staffDrop ? `You now have ${staffDrop.total} battlesta${staffDrop.total === 1 ? "ff" : "ves"}.` : ""}
                />
                <LevelUpPopup levelUp={levelUp} onClose={closeLevelUp} />
            </div>
            <div className="altar-row">
                {mode === "zmi" ? "" :
                    !combination ?
                        ELEMENTS.map((r) => renderAltar({ id: r, name: RUNES[r].name, icon: RUNES[r].icon, req: RUNES[r].lvl }))
                        :
                        Object.entries(COMBOS).map(([id, c]) => renderAltar({ id, name: c.name, icon: c.icon, req: c.lvl, combo: c.parts }))
                }
                {mode === "zmi" ? "" :
                    ["astral", "law", "blood", "wrath"].map((r) => renderAltar({ id: r, name: RUNES[r].name, icon: RUNES[r].icon, req: RUNES[r].lvl }))
                }
                {ouraniaAltar ? renderAltar({ id: "ourania", name: "Ourania", icon: zmiAltar, req: 1 }) : ""}
            </div>

            {staffOptions.length > 0 ?
                <div className="altar-row staff-row">
                    {staffOptions.map((r) => (
                        <Tooltip disableInteractive key={r} arrow placement="top" title={battlestaff > 0 ? "" : <Typography>You need a battlestaff to craft this!</Typography>}>
                            <span>
                                <Button variant="outlined" color="success" className="staff-button" disabled={battlestaff <= 0} onClick={() => { setType(r); setOpen(true); }}>
                                    <img src={RUNES[r].orb} alt="" width="32px" height="32px"></img>&nbsp;{RUNES[r].name} Staff
                                </Button>
                            </span>
                        </Tooltip>
                    ))}
                </div> : ""}

            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Craft a{type === "air" || type === "earth" || type === "astral" ? "n" : ""} {type.charAt(0).toUpperCase() + type.slice(1)} Staff?</DialogTitle>
                <DialogContent>
                    <DialogContentText color="white">
                        A{type === "air" || type === "earth" || type === "astral" ? "n" : ""} {type.charAt(0).toUpperCase() + type.slice(1)} Staff will provide you with infinite {type} runes, removing the {type} rune requirements from upgrades.
                        <br></br>
                        <font color="red"><b>You can only have one staff at a time! Any previously made staff will return the orb, but you will lose the battlestaff!</b></font>
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)} sx={{color: "white"}}>Cancel</Button>
                    <Button variant="contained" color="success" onClick={() => {
                        setStaff(type);
                        setBattlestaff((b) => b - 1);
                        setOpen(false);
                    }}>Craft staff</Button>
                </DialogActions>
            </Dialog>
        </Box>
    )
}
