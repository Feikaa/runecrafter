import { Box, Button, Dialog, DialogContent, DialogContentText, DialogTitle, IconButton, Tooltip, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import "../styles/InventorySection.scss";
// import Item from "../class/Item.jsx";
import React, { useRef, useState } from 'react';
import pouch1 from "../icons/pouch1.png";
import pouch2 from "../icons/pouch2.png";
import pouch3 from "../icons/pouch3.png";
import pouch4 from "../icons/pouch4.png";
import pouch5 from "../icons/pouch5.png";
import Battlestaff from "../icons/battlestaff.png";
import InventoryTabIcon from "../icons/inventory_tab.png";
import StatsTabIcon from "../icons/stats_tab.png";
import StatsPanel from "./StatsSection";
import Bloodessence from "../icons/blood_essence.png";
import AirGloves from "../icons/air_gloves.png";
import EarthGloves from "../icons/earth_gloves.png";
import WaterGloves from "../icons/water_gloves.png";
import FireGloves from "../icons/fire_gloves.png";
import ElementalOffer from "../icons/demon_offer.png";
import CatalyticOffer from "../icons/sinister_offer.png";
import AirRune from "../icons/air_rune_small.png";
import AirRuneChecked from "../icons/air_rune_small_checked.png";
import EarthRune from "../icons/earth_rune_small.png";
import EarthRuneChecked from "../icons/earth_rune_small_checked.png";
import WaterRune from "../icons/water_rune_small.png";
import WaterRuneChecked from "../icons/water_rune_small_checked.png";
import FireRune from "../icons/fire_rune_small.png";
import FireRuneChecked from "../icons/fire_rune_small_checked.png";
import AstralRune from "../icons/astral_rune_small.png";
import AstralRuneChecked from "../icons/astral_rune_small_checked.png";
import LawRune from "../icons/law_rune_small.png";
import LawRuneChecked from "../icons/law_rune_small_checked.png";
import BloodRune from "../icons/blood_rune_small.png";
import BloodRuneChecked from "../icons/blood_rune_small_checked.png";
import WrathRune from "../icons/wrath_rune_small.png";
import WrathRuneChecked from "../icons/wrath_rune_small_checked.png";
import DemonOffer from "../audio/demon_offer.mp3";
import SinisterOffer from "../audio/sinister_offer.mp3";
import craftAudio from "../audio/craft.wav";
import { playSound, preloadSound } from "../sound";
import NumericInput from "react-numeric-input";
import Ring from "../icons/ring_of_the_elements.png";
import RingCharged from "../icons/ring_of_the_elements_charged.png";
import { EXTRACTS, EXTRACT_KEYS, TAINTED_ICON } from "../extracts";
import { LANTERN_LOGS, LANTERN_ICON, lanternLog } from "../lantern";

// Decoded once and played through Web Audio (see sound.js). Creating a new
// Audio element on every render piled up hundreds of media players.
preloadSound(DemonOffer);
preloadSound(SinisterOffer);
preloadSound(craftAudio);

export default function InventorySection(props) {

    const mute = props.mute;


    const inventory = props.inventory;
    const pouch = props.pouch;
    const pouchList = [pouch1, pouch2, pouch3, pouch4, pouch5, pouch5];
    const extra = props.extra;

    const battlestaff = props.battlestaff;
    const bloodEssence = props.bloodEssence;

    const air = props.air;
    const earth = props.earth;
    const water = props.water;
    const fire = props.fire;
    const astral = props.astral;
    const law = props.law;
    const blood = props.blood;
    const wrath = props.wrath;
    const setAir = props.setAir;
    const setEarth = props.setEarth;
    const setWater = props.setWater;
    const setFire = props.setFire;
    const setAstral = props.setAstral;
    const setLaw = props.setLaw;
    const setBlood = props.setBlood;
    const setWrath = props.setWrath;

    const staff = props.staff;

    const airGloves = props.airGloves;
    const earthGloves = props.earthGloves;
    const waterGloves = props.waterGloves;
    const fireGloves = props.fireGloves;
    const ringofElements = props.ringofElements;
    const ringCharge = props.ringCharge;
    const setRingCharge = props.setRingCharge;

    const lawOutfit = props.lawOutfit;
    const bloodOutfit = props.bloodOutfit;
    const wrathOutfit = props.wrathOutfit;

    const elementalOffer = props.elementalOffer;
    const catalyticOffer = props.catalyticOffer;


    const [openE, setOpenE] = useState(false);
    const [openC, setOpenC] = useState(false);
    const [openR, setOpenR] = useState(false);

    const handleClickOpenE = () => {
        setElement("");
        setAmount(0);
        setOffer("");
        if (staff !== "") {
            if (staff === "air") {
              setAir(0);
            } else if (staff === "earth") {
              setEarth(0);
            } else if (staff === "water") {
              setWater(0);
            } else if (staff === "fire") {
              setFire(0);
            } else if (staff === "astral") {
              setAstral(0);
            } else if (staff === "law") {
              setLaw(0);
            } else if (staff === "blood") {
              setBlood(0);
            } else {
              setWrath(0);
            }
          }
        setOpenE(true);
    }
    const handleCloseE = () => {
        setOpenE(false);
    }
    
    const handleClickOpenC = () => {
        setElement("");
        setAmount(0);
        setOffer("");
        if (staff !== "") {
            if (staff === "air") {
              setAir(0);
            } else if (staff === "earth") {
              setEarth(0);
            } else if (staff === "water") {
              setWater(0);
            } else if (staff === "fire") {
              setFire(0);
            } else if (staff === "astral") {
              setAstral(0);
            } else if (staff === "law") {
              setLaw(0);
            } else if (staff === "blood") {
              setBlood(0);
            } else {
              setWrath(0);
            }
          }
        setOpenC(true);
    }
    const handleCloseC = () => {
        setOpenC(false);
    }

    const handleClickOpenR = () => {
        setElement("");
        setAmount(0);
        if (staff !== "") {
            if (staff === "air") {
              setAir(0);
            } else if (staff === "earth") {
              setEarth(0);
            } else if (staff === "water") {
              setWater(0);
            } else if (staff === "fire") {
              setFire(0);
            } else if (staff === "astral") {
              setAstral(0);
            } else if (staff === "law") {
              setLaw(0);
            } else if (staff === "blood") {
              setBlood(0);
            } else {
              setWrath(0);
            }
          }
        setOpenR(true);
    }
    const handleCloseR = () => {
        setOpenR(false);
    }


    const getMax = (elem) => {
        if (elem === "air") {
            return Math.min(air, law);
        } else if (elem === "earth") {
            return Math.min(earth, law);
        } else if (elem === "water") {
            return Math.min(water, law);
        } else {
            return Math.min(fire, law);
        }
    }

    const [element, setElement] = useState("");
    const [amount, setAmount] = useState(0);
    const [offer, setOffer] = useState("");
    
    // Abyssal lantern: click it to choose which unlocked log is lit.
    const [lanternOpen, setLanternOpen] = useState(false);
    const litLog = lanternLog(props.lanternLog);

    const hasPouch = pouch || lawOutfit === 5 || bloodOutfit === 5 || wrathOutfit === 5;
    const extras = [
        battlestaff > 0 && { key: "staff", icon: Battlestaff, label: "Battlestaves", count: battlestaff },
        hasPouch && { key: "pouch", icon: pouchList[Math.max(0, pouch - 1)], label: "Essence in pouches", count: extra },
        airGloves > 0 && { key: "airgloves", icon: AirGloves, label: "Air gloves charges", count: airGloves },
        earthGloves > 0 && { key: "earthgloves", icon: EarthGloves, label: "Earth gloves charges", count: earthGloves },
        waterGloves > 0 && { key: "watergloves", icon: WaterGloves, label: "Water gloves charges", count: waterGloves },
        fireGloves > 0 && { key: "firegloves", icon: FireGloves, label: "Fire gloves charges", count: fireGloves },
        bloodEssence > 0 && { key: "bloodessence", icon: Bloodessence, label: "Blood essence charges", count: bloodEssence },
        ringofElements && { key: "ring", icon: ringCharge > 0 ? RingCharged : Ring, label: "Ring of the Elements - click to charge", count: ringCharge, onClick: handleClickOpenR, color: ringCharge > 0 ? "#00ff80" : "#ff4040" },
        elementalOffer && { key: "eoffer", icon: ElementalOffer, label: "Demonic offering - convert elemental runes", onClick: handleClickOpenE },
        props.lantern > 0 && {
            key: "lantern", icon: litLog ? litLog.icon : LANTERN_ICON, onClick: () => setLanternOpen(true),
            label: "Abyssal lantern - " + (litLog ? litLog.name + ": " + litLog.effect : "not lit") + ". Click to change logs",
        },
        props.tainted > 0 && { key: "tainted", icon: TAINTED_ICON, label: "Tainted essence (make extracts at the Scar)", count: props.tainted },
        ...EXTRACT_KEYS.map((k) => (props.extracts || {})[k] > 0 && {
            key: k, icon: EXTRACTS[k].icon, count: props.extracts[k],
            label: EXTRACTS[k].name + (props.useExtracts ? " (in use: +" + EXTRACTS[k].bonus + " runes per essence)" : " (not in use, turn on at the Scar)"),
            color: props.useExtracts ? undefined : "#ff4040",
        }),
        catalyticOffer && { key: "coffer", icon: CatalyticOffer, label: "Sinister offering - convert catalytic runes", onClick: handleClickOpenC },
    ].filter(Boolean);

    // Which tab of the side panel is open: the inventory or the stats.
    const [tab, setTab] = useState("inventory");
    // Height of the inventory contents, so the stats tab can match it.
    const inventoryRef = useRef(null);
    const [inventoryHeight, setInventoryHeight] = useState(0);
    const openTab = (next) => {
        if (tab === "inventory" && inventoryRef.current) setInventoryHeight(inventoryRef.current.offsetHeight);
        setTab(next);
    };

    return (
        <React.Fragment>
        <Dialog open={lanternOpen} onClose={() => setLanternOpen(false)} PaperProps={{ className: "osrs-shop lantern-window" }}>
            <div className="shop-titlebar">
                <span className="shop-title">Abyssal Lantern</span>
                <IconButton className="shop-close" onClick={() => setLanternOpen(false)} aria-label="Close" size="small"><CloseIcon fontSize="small" /></IconButton>
            </div>
            <div className="lantern-logs">
                {LANTERN_LOGS.map((l, i) => {
                    const unlocked = i < (props.lantern || 0);
                    const lit = props.lanternLog === l.key;
                    return (
                        <button key={l.key} className={"lantern-log" + (lit ? " lit" : "")} disabled={!unlocked}
                            onClick={() => { props.setLanternLog(l.key); setLanternOpen(false); }}>
                            <img src={l.icon} alt=""></img>
                            <span>
                                <b>{l.name}{lit ? " (lit)" : ""}</b>
                                <span>{unlocked ? l.effect : "Unlock at lantern level " + (i + 1) + " in the Rift Shop"}</span>
                            </span>
                        </button>
                    );
                })}
            </div>
            <div className="shop-footer">Switching logs is free. Effects apply to crafted runes, not extract bonuses.</div>
        </Dialog>
        <div className="inventory-panel">
            <div className="panel-tabs" role="tablist">
                <Tooltip disableInteractive arrow placement="top" title="Inventory">
                    <button type="button" role="tab" aria-selected={tab === "inventory"} aria-label="Inventory"
                        className={"panel-tab" + (tab === "inventory" ? " active" : "")} onClick={() => openTab("inventory")}>
                        <img src={InventoryTabIcon} alt=""></img>
                    </button>
                </Tooltip>
                <Tooltip disableInteractive arrow placement="top" title="Stats">
                    <button type="button" role="tab" aria-selected={tab === "stats"} aria-label="Stats"
                        className={"panel-tab" + (tab === "stats" ? " active" : "")} onClick={() => openTab("stats")}>
                        <img src={StatsTabIcon} alt=""></img>
                    </button>
                </Tooltip>
            </div>
            {tab === "stats" ? <div className="stats-tab" style={{ minHeight: inventoryHeight }}><StatsPanel stats={props.stats} sessionStats={props.sessionStats} /></div> : <div ref={inventoryRef}>
            {extras.length > 0 ?
            <div className="inventory-extras">
                {extras.map((x) => (
                    <Tooltip disableInteractive key={x.key} arrow placement="left" title={<Typography>{x.label}{x.count !== undefined ? ": " + x.count.toLocaleString() : ""}</Typography>}>
                        <div className={"inv-slot" + (x.onClick ? " clickable" : "")} onClick={x.onClick}>
                            <img src={x.icon} alt={x.label}></img>
                            {x.count !== undefined ? <span className="inv-count" style={{ color: x.color || "#ffff00" }}>{x.count.toLocaleString()}</span> : ""}
                        </div>
                    </Tooltip>
                ))}
            </div> : ""}
            <div className="inventory-grid">
                {Array.from({ length: 28 }, (_, i) => (
                    <div key={i} className="inv-slot">{inventory[i] || ""}</div>
                ))}
            </div>
            </div>}
        </div>
        <Box>
            <Dialog open={openE} onClose={handleCloseE}>
                <DialogTitle>Convert Elemental Runes</DialogTitle>
                <DialogContent>
                    <DialogContentText color="white">Select rune to craft</DialogContentText>
                    <Button onClick={() => {
                        setElement("air")
                    }} disabled={offer === "air" ? true : false}><img src={element !== "air" ? AirRune : AirRuneChecked} alt="Air" width="48px" height="48px"></img></Button>
                    <Button onClick={() => {
                        setElement("earth")
                    }} disabled={offer === "earth" ? true : false}><img src={element !== "earth" ? EarthRune : EarthRuneChecked} alt="Earth" width="48px" height="48px"></img></Button>
                    <Button onClick={() => {
                        setElement("water")
                    }} disabled={offer === "water" ? true : false}><img src={element !== "water" ? WaterRune : WaterRuneChecked} alt="Water" width="48px" height="48px"></img></Button>
                    <Button onClick={() => {
                        setElement("fire")
                    }} disabled={offer === "fire" ? true : false}><img src={element !== "fire" ? FireRune : FireRuneChecked} alt="Fire" width="48px" height="48px"></img></Button>
                    {element !== "" ?
                    <React.Fragment>
                    <br></br>
                    <DialogContentText color="white">How many runes? {amount > 0 ? "(" + amount * 20 + " runes required)": ""}</DialogContentText>
                    <NumericInput min={0} max={Math.floor(Math.max(...[air, earth, water, fire]) / 20)} step={1} onChange={(value) => {
                        if (Math.floor(Math.max(...[air, earth, water, fire]) / 20) >= value) {
                            setAmount(value)
                        } else {
                            setAmount(Math.floor(Math.max(...[air, earth, water, fire]) / 20));
                        }
                    }} value={amount}/>
                    </React.Fragment>
                    :
                    ""}
                    {amount !== 0 ?
                    <React.Fragment>
                        <DialogContentText color="white">Select rune to offer</DialogContentText>
                        <Button onClick={() => {
                            setOffer("air")
                        }} disabled={element === "air" ? true : air < amount * 20 ? true : false}><img src={offer !== "air" ? AirRune : AirRuneChecked} alt="Air" width="48px" height="48px"></img></Button>
                        <Button onClick={() => {
                            setOffer("earth")
                        }} disabled={element === "earth" ? true : earth < amount * 20 ? true : false}><img src={offer !== "earth" ? EarthRune : EarthRuneChecked} alt="Earth" width="48px" height="48px"></img></Button>
                        <Button onClick={() => {
                            setOffer("water")
                        }} disabled={element === "water" ? true : water < amount * 20 ? true : false}><img src={offer !== "water" ? WaterRune : WaterRuneChecked} alt="Water" width="48px" height="48px"></img></Button>
                        <Button onClick={() => {
                            setOffer("fire")
                        }} disabled={element === "fire" ? true : fire < amount * 20 ? true : false}><img src={offer !== "fire" ? FireRune : FireRuneChecked} alt="Fire" width="48px" height="48px"></img></Button>
                    </React.Fragment>
                    :
                    ""}
                    <br></br>
                    <Box component="span" m={1} display="flex" justifyContent="space-between" alignItems="center">
                    <Button variant="contained" color="error" onClick={handleCloseE}>Exit</Button>
                    <Button variant="contained" color="success" disabled={element !== "" && amount !== 0 && offer !== "" ? false : true} onClick={() => {
                        if (Math.floor(Math.max(...[air, earth, water, fire]) / 20) >= amount) {
                            if (!mute) {
                                playSound(DemonOffer, 0.1);
                            }
                            if (element === "air") {
                                setAir(air + amount);
                            } else if (element === "earth") {
                                setEarth(earth + amount);
                            } else if (element === "water") {
                                setWater(water + amount);
                            } else if (element === "fire") {
                                setFire(fire + amount);
                            }
                            if (offer === "air") {
                                setAir(air - (amount * 20));
                            } else if (offer === "earth") {
                                setEarth(earth - (amount * 20));
                            } else if (offer === "water") {
                                setWater(water - (amount * 20));
                            } else if (offer === "fire") {
                                setFire(fire - (amount * 20));
                            }
                            handleCloseE();
                        }
                    }}>Craft</Button>
                    </Box>
                </DialogContent>
            </Dialog>

            <Dialog open={openC} onClose={handleCloseC}>
                <DialogTitle>Convert Catalytic Runes</DialogTitle>
                <DialogContent>
                    <DialogContentText color="white">Select rune to craft</DialogContentText>
                    <Button onClick={() => {
                        setElement("astral")
                    }} disabled={offer === "astral" ? true : false}><img src={element !== "astral" ? AstralRune : AstralRuneChecked} alt="Astral" width="48px" height="48px"></img></Button>
                    <Button onClick={() => {
                        setElement("law")
                    }} disabled={offer === "law" ? true : false}><img src={element !== "law" ? LawRune : LawRuneChecked} alt="Law" width="48px" height="48px"></img></Button>
                    <Button onClick={() => {
                        setElement("blood")
                    }} disabled={offer === "blood" ? true : false}><img src={element !== "blood" ? BloodRune : BloodRuneChecked} alt="Blood" width="48px" height="48px"></img></Button>
                    <Button onClick={() => {
                        setElement("wrath")
                    }} disabled={offer === "wrath" ? true : false}><img src={element !== "wrath" ? WrathRune : WrathRuneChecked} alt="Wrath" width="48px" height="48px"></img></Button>
                    {element !== "" ?
                    <React.Fragment>
                    <br></br>
                    <DialogContentText color="white">How many runes? {amount > 0 ? "(" + amount * 20 + " runes required)": ""}</DialogContentText>
                    <NumericInput min={0} max={Math.floor(Math.max(...[astral, law, blood, wrath]) / 20)} step={1} onChange={(value) => {
                        if (Math.floor(Math.max(...[astral, law, blood, wrath]) / 20) >= value) {
                            setAmount(value)
                        } else {
                            setAmount(Math.floor(Math.max(...[astral, law, blood, wrath]) / 20));
                        }
                    }} value={amount}/>
                    </React.Fragment>
                    :
                    ""}
                    {amount !== 0 ?
                    <React.Fragment>
                        <DialogContentText color="white">Select rune to offer</DialogContentText>
                        <Button onClick={() => {
                            setOffer("astral")
                        }} disabled={element === "astral" ? true : astral < amount * 20 ? true : false}><img src={offer !== "astral" ? AstralRune : AstralRuneChecked} alt="Astral" width="48px" height="48px"></img></Button>
                        <Button onClick={() => {
                            setOffer("law")
                        }} disabled={element === "law" ? true : law < amount * 20 ? true : false}><img src={offer !== "law" ? LawRune : LawRuneChecked} alt="Law" width="48px" height="48px"></img></Button>
                        <Button onClick={() => {
                            setOffer("blood")
                        }} disabled={element === "blood" ? true : blood < amount * 20 ? true : false}><img src={offer !== "blood" ? BloodRune : BloodRuneChecked} alt="Blood" width="48px" height="48px"></img></Button>
                        <Button onClick={() => {
                            setOffer("wrath")
                        }} disabled={element === "wrath" ? true : wrath < amount * 20 ? true : false}><img src={offer !== "wrath" ? WrathRune : WrathRuneChecked} alt="Wrath" width="48px" height="48px"></img></Button>
                    </React.Fragment>
                    :
                    ""}
                    <br></br>
                    <Box component="span" m={1} display="flex" justifyContent="space-between" alignItems="center">
                    <Button variant="contained" color="error" onClick={handleCloseC}>Exit</Button>
                    <Button variant="contained" color="success" disabled={element !== "" && amount !== 0 && offer !== "" ? false : true} onClick={() => {
                        if (Math.floor(Math.max(...[astral, law, blood, wrath]) / 20) >= amount) {
                            if (!mute) {
                                playSound(SinisterOffer, 0.1);
                            }
                            if (element === "astral") {
                                setAstral(astral + amount);
                            } else if (element === "law") {
                                setLaw(law + amount);
                            } else if (element === "blood") {
                                setBlood(blood + amount);
                            } else if (element === "wrath") {
                                setWrath(wrath + amount);
                            }
                            if (offer === "astral") {
                                setAstral(astral - (amount * 20));
                            } else if (offer === "law") {
                                setLaw(law - (amount * 20));
                            } else if (offer === "blood") {
                                setBlood(blood - (amount * 20));
                            } else if (offer === "wrath") {
                                setWrath(wrath - (amount * 20));
                            }
                            handleCloseC();
                        }
                    }}>Craft</Button>
                    </Box>
                </DialogContent>
            </Dialog>

            <Dialog open={openR} onClose={handleCloseR}>
                <DialogTitle color="white">Select rune to offer</DialogTitle>
                <DialogContent>
                <Button onClick={() => {
                        setElement("air");
                        setAmount(0);
                    }}><img src={element !== "air" ? AirRune : AirRuneChecked} alt="Air" width="48px" height="48px"></img></Button>
                    <Button onClick={() => {
                        setElement("earth")
                        setAmount(0);
                    }}><img src={element !== "earth" ? EarthRune : EarthRuneChecked} alt="Earth" width="48px" height="48px"></img></Button>
                    <Button onClick={() => {
                        setElement("water")
                        setAmount(0);
                    }}><img src={element !== "water" ? WaterRune : WaterRuneChecked} alt="Water" width="48px" height="48px"></img></Button>
                    <Button onClick={() => {
                        setElement("fire")
                        setAmount(0);
                    }}><img src={element !== "fire" ? FireRune : FireRuneChecked} alt="Fire" width="48px" height="48px"></img></Button>
                {element !== "" ?
                    <React.Fragment>
                    <br></br>
                    <DialogContentText color="white">How many charges? {law === 0 ? <font color="red">Law runes required!</font> : ""} {amount > 0 ? "(-" + amount : ""} {amount > 0 ? <img src={LawRune}></img> : ""}{amount > 0 ? ")" : ""}</DialogContentText>
                    
                    <NumericInput name="ringInput" min={0} max={getMax(element)} step={1} onChange={(value) => {
                        if (getMax(element) >= value) {
                            setAmount(value)
                        } else {
                            setAmount(getMax(element));
                        }
                    }} value={amount}/>
                    </React.Fragment>
                    :
                    ""}
                <Box component="span" m={1} display="flex" justifyContent="space-between" alignItems="center">
                    <Button variant="contained" color="error" onClick={handleCloseR}>Exit</Button>
                    <Button variant="contained" color="success" disabled={element !== "" && amount !== 0 ? false : true} onClick={() => {
                        if (getMax(element) >= amount) {
                            if (!mute) {
                                playSound(craftAudio, 0.1);
                            }
                            if (element === "air") {
                                setAir(air - amount);
                            } else if (element === "earth") {
                                setEarth(earth - amount);
                            } else if (element === "water") {
                                setWater(water - amount);
                            } else {
                                setFire(fire - amount);
                            }
                            setLaw(law - amount);
                            setRingCharge(ringCharge + amount);
                            handleCloseR();
                        }
                    }}>Charge</Button>
                </Box>
                </DialogContent>
            </Dialog>
        </Box>
        </React.Fragment>
    )
}