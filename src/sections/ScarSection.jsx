import React, { useState } from "react";
import { Box, Button, Dialog, IconButton, Tooltip, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import airRune from "../icons/air_rune_small.png";
import earthRune from "../icons/earth_rune_small.png";
import waterRune from "../icons/water_rune_small.png";
import fireRune from "../icons/fire_rune_small.png";
import cosmicRune from "../icons/cosmic_rune_small.png";
import astralRune from "../icons/astral_rune_small.png";
import lawRune from "../icons/law_rune_small.png";
import bloodRune from "../icons/blood_rune_small.png";
import wrathRune from "../icons/wrath_rune_small.png";
import dustRune from "../icons/dust_rune_small.png";
import mistRune from "../icons/mist_rune_small.png";
import mudRune from "../icons/mud_rune_small.png";
import smokeRune from "../icons/smoke_rune_small.png";
import steamRune from "../icons/steam_rune_small.png";
import lavaRune from "../icons/lava_rune_small.png";
import { EXTRACTS, EXTRACT_KEYS, TAINTED_ICON, TAINTED_PER_CHUNK, TAINTED_PER_EXTRACT, REFUND_RATE } from "../extracts";
import { logEvent } from "../logger";
import { formatNumber } from "../util";
import "../styles/Shop.scss";
import "../styles/Log.scss";
import "../styles/Scar.scss";

const RUNE_ICONS = {
    air: airRune, earth: earthRune, water: waterRune, fire: fireRune, cosmic: cosmicRune,
    astral: astralRune, law: lawRune, blood: bloodRune, wrath: wrathRune,
    dust: dustRune, mist: mistRune, mud: mudRune, smoke: smokeRune, steam: steamRune, lava: lavaRune,
};

// "The Scar" window: turn tainted essence into runic extracts, refund them,
// and switch using extracts on or off.
export default function ScarSection(props) {
    const { tainted, setTainted, extracts, setExtracts, useExtracts, setUseExtracts, runes, setRunes } = props;
    const [open, setOpen] = useState(false);

    // How many of an extract you can make right now.
    function maxMake(key) {
        const fee = EXTRACTS[key].fee;
        const byTainted = Math.floor(tainted / TAINTED_PER_EXTRACT);
        const byFee = fee ? Math.floor((runes[fee[0]] || 0) / fee[1]) : Infinity;
        return Math.max(0, Math.min(byTainted, byFee));
    }

    function make(key, wanted) {
        const n = Math.min(wanted, maxMake(key));
        if (n <= 0) return;
        const fee = EXTRACTS[key].fee;
        setTainted((t) => t - n * TAINTED_PER_EXTRACT);
        if (fee) setRunes[fee[0]]((v) => v - n * fee[1]);
        setExtracts((e) => ({ ...e, [key]: (e[key] || 0) + n }));
        logEvent("purchase", `Made ${formatNumber(n)} ${EXTRACTS[key].name.toLowerCase()}${n === 1 ? "" : "s"}.`);
    }

    // Refunds every extract of a kind: 90% of the rune fee (tainted essence is lost).
    function refund(key) {
        const n = extracts[key] || 0;
        if (n <= 0) return;
        const fee = EXTRACTS[key].fee;
        const back = fee ? Math.floor(n * fee[1] * REFUND_RATE) : 0;
        setExtracts((e) => ({ ...e, [key]: 0 }));
        if (fee && back > 0) setRunes[fee[0]]((v) => v + back);
        logEvent("purchase", `Refunded ${formatNumber(n)} ${EXTRACTS[key].name.toLowerCase()}${n === 1 ? "" : "s"}${back ? ` for ${formatNumber(back)} ${fee[0]} runes` : ""}.`);
    }

    return (
        <Box sx={{ paddingBottom: "15px", mx: "auto" }}>
            <Button variant="contained" className="osrs-button" onClick={() => setOpen(true)}>The Scar</Button>
            <Dialog open={open} onClose={() => setOpen(false)} maxWidth={false} PaperProps={{ className: "osrs-shop scar-window" }}>
                <div className="shop-titlebar">
                    <span className="shop-title">The Scar</span>
                    <IconButton className="shop-close" onClick={() => setOpen(false)} aria-label="Close" size="small"><CloseIcon fontSize="small" /></IconButton>
                </div>
                <div className="scar-summary">
                    <div className="scar-tainted">
                        <img src={TAINTED_ICON} alt=""></img>
                        <div>
                            <b>{formatNumber(tainted)}</b> tainted essence
                            <div className="scar-hint">Pick <i>Tainted</i> in the essence picker to mine chunks (each chunk is {TAINTED_PER_CHUNK} tainted essence).</div>
                        </div>
                    </div>
                    <Tooltip disableInteractive arrow title={<Typography>When on, every essence you craft uses one matching extract for bonus runes. Bonus runes give no XP.</Typography>}>
                        <button className={"log-filter scar-toggle" + (useExtracts ? " active" : "")} onClick={() => setUseExtracts(!useExtracts)}>
                            Use extracts: {useExtracts ? "On" : "Off"}
                        </button>
                    </Tooltip>
                </div>
                <div className="scar-grid">
                    {EXTRACT_KEYS.map((key) => {
                        const x = EXTRACTS[key];
                        const max = maxMake(key);
                        return (
                            <div key={key} className="scar-tile">
                                <div className="scar-head">
                                    <img src={x.icon} alt=""></img>
                                    <div>
                                        <div className="scar-name">{x.name}</div>
                                        <div className="scar-owned">You have {formatNumber(extracts[key] || 0)}</div>
                                    </div>
                                </div>
                                <div className="scar-line">
                                    +{x.bonus} runes per essence crafted:
                                    <span className="scar-runes">{x.runes.map((r) => <img key={r} src={RUNE_ICONS[r]} alt={r} title={r}></img>)}</span>
                                </div>
                                <div className="scar-line scar-cost">
                                    Each: {TAINTED_PER_EXTRACT} tainted essence{x.fee ? <React.Fragment> + {x.fee[1]} <img src={RUNE_ICONS[x.fee[0]]} alt={x.fee[0]}></img></React.Fragment> : ""}
                                </div>
                                <div className="scar-buttons">
                                    {[1, 10, 100].map((n) => (
                                        <button key={n} className="log-filter" disabled={max < 1} onClick={() => make(key, n)}>Make {n}</button>
                                    ))}
                                    <button className="log-filter" disabled={max < 1} onClick={() => make(key, max)}>Make all ({formatNumber(max)})</button>
                                    <Tooltip disableInteractive arrow title={<Typography>{x.fee ? `Returns ${Math.round(REFUND_RATE * 100)}% of the rune fee. The tainted essence is lost.` : "Warped extracts have no rune fee, so there is nothing to refund."}</Typography>}>
                                        <span><button className="log-filter" disabled={!x.fee || !extracts[key]} onClick={() => refund(key)}>Refund all</button></span>
                                    </Tooltip>
                                </div>
                            </div>
                        );
                    })}
                </div>
                <div className="shop-footer">Extracts, tainted essence and Scar access reset when you prestige.</div>
            </Dialog>
        </Box>
    );
}
