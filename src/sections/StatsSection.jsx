import React from "react";
import { Tooltip, Typography } from "@mui/material";
import airRune from "../icons/air_rune_small.png";
import earthRune from "../icons/earth_rune_small.png";
import waterRune from "../icons/water_rune_small.png";
import fireRune from "../icons/fire_rune_small.png";
import astralRune from "../icons/astral_rune_small.png";
import cosmicRune from "../icons/cosmic_rune_small.png";
import lawRune from "../icons/law_rune_small.png";
import bloodRune from "../icons/blood_rune_small.png";
import wrathRune from "../icons/wrath_rune_small.png";
import battlestaffIcon from "../icons/battlestaff.png";
import { ITEM_ICONS } from "../class/Item";
import { formatNumber } from "../util";
import "../styles/Stats.scss";

const TILES = [
    { key: "air", label: "Air runes crafted", icon: airRune, get: (s) => s.runes.air },
    { key: "earth", label: "Earth runes crafted", icon: earthRune, get: (s) => s.runes.earth },
    { key: "water", label: "Water runes crafted", icon: waterRune, get: (s) => s.runes.water },
    { key: "fire", label: "Fire runes crafted", icon: fireRune, get: (s) => s.runes.fire },
    { key: "astral", label: "Astral runes crafted", icon: astralRune, get: (s) => s.runes.astral },
    { key: "cosmic", label: "Cosmic runes crafted", icon: cosmicRune, get: (s) => s.runes.cosmic },
    { key: "law", label: "Law runes crafted", icon: lawRune, get: (s) => s.runes.law },
    { key: "blood", label: "Blood runes crafted", icon: bloodRune, get: (s) => s.runes.blood },
    { key: "wrath", label: "Wrath runes crafted", icon: wrathRune, get: (s) => s.runes.wrath },
    { key: "battlestaves", label: "Battlestaves found", icon: battlestaffIcon, get: (s) => s.battlestaves },
    { key: "rune_essence", label: "Rune essence mined", icon: ITEM_ICONS.rune_essence, get: (s) => s.essence.rune_essence },
    { key: "daeyalt_essence", label: "Daeyalt essence mined", icon: ITEM_ICONS.daeyalt_essence, get: (s) => s.essence.daeyalt_essence },
    { key: "dark_essence", label: "Dark essence mined", icon: ITEM_ICONS.dark_essence, get: (s) => s.essence.dark_essence },
];

const totalEssence = (s) => Object.values(s.essence).reduce((a, b) => a + b, 0);

// Short numbers so they fit a small skill-style tile: 999 / 1.2K / 12K / 1.2M / 3B
// (one decimal below 10, rounded down so it never overstates)
function shortNumber(n) {
    n = Math.floor(n || 0);
    if (n < 1000) return String(n);
    for (const [size, suffix] of [[1e9, "B"], [1e6, "M"], [1e3, "K"]]) {
        if (n >= size) {
            const v = n / size;
            return (v < 10 ? Math.floor(v * 10) / 10 : Math.floor(v)) + suffix;
        }
    }
}

// OSRS skills-tab style statistics, shown in the inventory panel's stats tab.
// Each tile shows "this session" on top and "all time" underneath.
export default function StatsPanel({ stats, sessionStats }) {
    return (
        <div className="stats-panel">
            <div className="stats-grid">
                {TILES.map((t) => (
                    <Tooltip disableInteractive key={t.key} arrow placement="left" title={
                        <Typography>
                            {t.label}
                            <br />This session: {formatNumber(t.get(sessionStats))}
                            <br />All time: {formatNumber(t.get(stats))}
                        </Typography>
                    }>
                        <div className="stat-tile">
                            <img className="stat-icon" src={t.icon} alt=""></img>
                            <span className="stat-top">{shortNumber(t.get(sessionStats))}</span>
                            <span className="stat-slash">/</span>
                            <span className="stat-bottom">{shortNumber(t.get(stats))}</span>
                        </div>
                    </Tooltip>
                ))}
            </div>
            <Tooltip disableInteractive arrow placement="left" title={<Typography>Runecraft XP gained across this whole save, including before prestiging.<br />This session: {formatNumber(sessionStats.xp)}</Typography>}>
                <div className="stats-total">
                    <div>Total XP:</div>
                    <div>{formatNumber(stats.xp)}</div>
                </div>
            </Tooltip>
            <Tooltip disableInteractive arrow placement="left" title={<Typography>All essence mined across this whole save.<br />This session: {formatNumber(totalEssence(sessionStats))}<br />Altar trips: {formatNumber(stats.crafts)} (this session: {formatNumber(sessionStats.crafts)})</Typography>}>
                <div className="stats-total">
                    <div>Total essence:</div>
                    <div>{formatNumber(totalEssence(stats))}</div>
                </div>
            </Tooltip>
            <div className="stats-legend">Top: this session · Bottom: all time</div>
        </div>
    );
}
