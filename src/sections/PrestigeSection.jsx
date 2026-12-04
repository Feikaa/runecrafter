import { Box, IconButton, Button, List, Grid, Tooltip, Typography, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Switch, FormControlLabel, Checkbox } from "@mui/material";
import React, { useState } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Prestige from "../icons/prestige.png";
import zmiAltar from "../icons/ourania_altar.png";
import ironLogo from "../icons/ironman_logo.png";
import RunecraftCape from "../icons/runecraft_cape.png";
import bindingNecklace from "../icons/binding_necklace.png";
import Ring from "../icons/ring_of_the_elements.png";
import Smashing1 from "../icons/smashing1.png";
import Smashing2 from "../icons/smashing2.png";
import Smashing3 from "../icons/smashing3.png";
import elementalStone from "../icons/elemental_stone_small.png";
import catalyticStone from "../icons/catalytic_stone_small.png";
import primordialCrystal from "../icons/primordial_crystal.png";
import pegasianCrystal from "../icons/pegasian_crystal.png";
import eternalCrystal from "../icons/eternal_crystal.png";
import pureEssence from "../icons/rune_essence.png";
import { reloadWithoutSaving } from "../util";
import CloseIcon from "@mui/icons-material/Close";
import "../styles/Shop.scss";
import { logEvent, startRun, shopClickLogger } from "../logger";
import { prestigeReward, loadPrestigeXp, savePrestigeXp, PRESTIGE_LEVEL, MILESTONES, BOOST_PER_STONE } from "../prestige";
import { formatNumber } from "../util";
import { LANTERN_LOGS, LANTERN_PRICES, LANTERN_ICON } from "../lantern";

// Rift Shop prices as [elemental, catalytic] stones. The big multipliers (Eternal,
// Trimmed Cape, Binding Necklace) are late purchases; quality-of-life items come first.
const PRICES = {
    cape: [2, 2],
    trimmedCape: [20, 20],
    binding: [12, 6],          // combination runes earn elemental XP, so mostly elemental
    ring: [5, 2],
    smashing: [[3, 4], [6, 8], [10, 12]],
    primordial: [4, 6],
    pegasian: [4, 3],
    eternal: [15, 15],
};

export default function PrestigeSection(props) {

    const lvl = props.lvl;
    const prestige = props.prestige;
    const pBoost = props.pBoost;
    const mode = props.mode;

    const air = props.air;
    const earth = props.earth;
    const water = props.water;
    const fire = props.fire;
    const astral = props.astral;
    const cosmic = props.cosmic || 0;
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

    const elemental = props.elemental;
    const catalytic = props.catalytic;
    const setElemental = props.setElemental;
    const setCatalytic = props.setCatalytic;

    const lawOutfit = props.lawOutfit;
    const bloodOutfit = props.bloodOutfit;
    const wrathOutfit = props.wrathOutfit;


    const staff = props.staff;
    const setStaff = props.setStaff;

    const runecraftCape = props.runecraftCape;
    const setRunecraftCape = props.setRunecraftCape;
    const ringofElements = props.ringofElements;
    const setRingofElements = props.setRingofElements;
    const combination = props.combination;
    const setCombination = props.setCombination;
    const autoclick = props.autoclick;
    const smashing = props.smashing;
    const setSmashing = props.setSmashing;
    const primordial = props.primordial;
    const setPrimordial = props.setPrimordial;
    const pegasian = props.pegasian;
    const setPegasian = props.setPegasian;
    const eternal = props.eternal;
    const setEternal = props.setEternal;
    const setEssenceType = props.setEssenceType;

    const theme = createTheme({
        palette: {
            prestige: {
                main: "gray",
                contrastText: "gold",
            },
            action: {
              disabled: "red"
            },
        },
        components: {
            MuiDrawer: {
                styleOverrides: {
                    paper: {
                        backgroundColor: "#1c1c1c",
                        color: "#fff",
                    }
                }
            },
            MuiDialog: {
                styleOverrides: {
                    paper: {
                        backgroundColor: "var(--bs-body-color)",
                        color: "white",
                    }
                }
            }
        }
    })

    const [open, setOpen] = useState(false);
    var save;

    const handleClickOpen = () => {
        setOpen(true);
    }

    const handleClose = () => {
        setOpen(false);
    }

    const handleChange = () => {
        setEternal(!eternal);
        
    }

    function remove(currentMode, elem, cata, lifetimeXp) {
        // Save everything first (e.g. prestige upgrades bought since the last save),
        // then overwrite / clear the values that prestige resets.
        if (props.saveGame) props.saveGame();
        // Remember lifetime XP so the next prestige only pays for XP gained after this one.
        savePrestigeXp(currentMode, lifetimeXp);
        logEvent("prestige", `Prestiged to ${prestige + 1}: got ${elem} elemental and ${cata} catalytic stone${elem + cata === 1 ? "" : "s"}.`);
        startRun(`New run started (prestige ${prestige + 1}).`);
        localStorage.setItem("prestige" + currentMode, prestige + 1);
        localStorage.setItem("elemental" + currentMode, elemental + elem);
        localStorage.setItem("catalytic" + currentMode, catalytic + cata);
        localStorage.setItem("pBoost" + currentMode, pBoost + (elem + cata) * BOOST_PER_STONE);

        localStorage.removeItem("inventory" + currentMode);
        localStorage.removeItem("inventoryitems" + currentMode);
        localStorage.removeItem("pouchtype" + currentMode);
        localStorage.removeItem("progress" + currentMode);
        localStorage.removeItem("lvl" + currentMode);
        localStorage.removeItem("xp" + currentMode);
        localStorage.removeItem("totalxp" + currentMode);
    
        localStorage.removeItem("air" + currentMode);
        localStorage.removeItem("earth" + currentMode);
        localStorage.removeItem("water" + currentMode);
        localStorage.removeItem("fire" + currentMode);
        localStorage.removeItem("astral" + currentMode);
        localStorage.removeItem("cosmic" + currentMode);
        localStorage.removeItem("law" + currentMode);
        localStorage.removeItem("blood" + currentMode);
        localStorage.removeItem("wrath" + currentMode);
    
        localStorage.removeItem("extra" + currentMode);
    
        localStorage.removeItem("airgloves" + currentMode);
        localStorage.removeItem("earthgloves" + currentMode);
        localStorage.removeItem("watergloves" + currentMode);
        localStorage.removeItem("firegloves" + currentMode);
    
        localStorage.removeItem("airlvl" + currentMode);
        localStorage.removeItem("earthlvl" + currentMode);
        localStorage.removeItem("waterlvl" + currentMode);
        localStorage.removeItem("firelvl" + currentMode);
        localStorage.removeItem("astrallvl" + currentMode);
        localStorage.removeItem("lawlvl" + currentMode);
        localStorage.removeItem("bloodlvl" + currentMode);
        localStorage.removeItem("wrathlvl" + currentMode);
    
        localStorage.removeItem("autoclick" + currentMode);
        localStorage.removeItem("pouch" + currentMode);
        localStorage.removeItem("hat" + currentMode);
        localStorage.removeItem("top" + currentMode);
        localStorage.removeItem("bottom" + currentMode);
        localStorage.removeItem("boots" + currentMode);
        localStorage.removeItem("bloodEssence" + currentMode);
    
        localStorage.removeItem("lawoutfit" + currentMode);
        localStorage.removeItem("bloodoutfit" + currentMode);
        localStorage.removeItem("wrathoutfit" + currentMode);
        localStorage.removeItem("infinityoutfit" + currentMode);
    
        localStorage.removeItem("battlestaff" + currentMode);
    
        localStorage.removeItem("timer" + currentMode);
    
        localStorage.removeItem("staff" + currentMode);
    
        localStorage.removeItem("elementaloffer" + currentMode);
        localStorage.removeItem("catalyticoffer" + currentMode);
    
        localStorage.removeItem("essenceType" + currentMode);
        localStorage.removeItem("daeyalt" + currentMode);
        localStorage.removeItem("dark" + currentMode);

        // The Scar (runic extracts) is per run.
        localStorage.removeItem("scar" + currentMode);
        localStorage.removeItem("tainted" + currentMode);
        localStorage.removeItem("extracts" + currentMode);
        localStorage.removeItem("useextracts" + currentMode);
    
        if (currentMode !== "zmi") {
          localStorage.removeItem("autoaltar" + currentMode);
          localStorage.removeItem("ouraniaaltar" + currentMode);
        }

        reloadWithoutSaving();
      }

    const [state, setState] = useState(false);

    // What prestiging right now would give (see src/prestige.js).
    const reward = prestigeReward(props.stats || {}, loadPrestigeXp(mode === "normal" ? "" : mode), props.totalxp || 0);
    
    const toggleDrawer = (open) => (event) => {
        if (
            event &&
            event.type === 'keydown' &&
            (event.key === 'Tab' || event.key === 'Shift')
        ) {
        return;
        }
        if (open && staff !== "") {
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
        setState(open);
    };

    // Abyssal lantern: each level unlocks the next log (willow > blisterwood > magic > redwood).
    function renderLantern() {
        const level = props.lantern || 0;
        const maxed = level >= LANTERN_LOGS.length;
        const next = maxed ? null : LANTERN_LOGS[level];
        const [e, c] = maxed ? [0, 0] : LANTERN_PRICES[level];
        const icon = maxed ? LANTERN_LOGS[LANTERN_LOGS.length - 1].icon : level === 0 ? LANTERN_ICON : next.icon;
        return (
            <Tooltip disableInteractive arrow placement="top" title={
                <React.Fragment>
                    <Typography>{maxed ? "Abyssal lantern fully upgraded." : level === 0 ? "A lantern from the Guardians of the Rift. Lit with willow logs: " + next.effect + "." : "Unlocks " + next.name.toLowerCase() + ": " + next.effect + "."}</Typography>
                    <Typography variant="body2" sx={{ color: "#c8b99a" }}>
                        Each level unlocks the next log. Pick which log is lit by clicking the lantern in your inventory. Kept when you prestige.
                    </Typography>
                    <ul style={{ margin: "4px 0 0", paddingLeft: "18px" }}>
                        {LANTERN_LOGS.map((l, i) => (
                            <li key={l.key}><Typography variant="body2" sx={{ color: i < level ? "#3fd35f" : "#fff" }}>Lvl {i + 1} {l.name}: {l.effect}</Typography></li>
                        ))}
                    </ul>
                </React.Fragment>}>
                <span style={{width: "250px", display: "block"}}>
            <Button sx={{border: 1, color: "green", height: "80px", width: "250px"}} disabled={maxed || elemental < e || catalytic < c} onClick={() => {
                setElemental(elemental - e);
                setCatalytic(catalytic - c);
                props.setLantern(level + 1);
                props.setLanternLog(next.key); // light the newly unlocked log
            }}>
                {maxed ? "Abyssal Lantern MAX" : level === 0 ? "Abyssal Lantern" : "Lantern: " + next.name}&nbsp; <img src={icon} alt="Abyssal lantern" height="30px" width="24px"></img>
                {maxed ? "" :
                <Grid container spacing={0} direction="row" alignItems="center" justifyContent="center">
                    <Box sx={{border: 1, width: "39px", color: elemental >= e ? "#3fd35f" : "#ff5a4d"}} width="55px">
                        <img src={elementalStone} alt="Elemental stone Amount"></img>
                        <br></br>{e}
                    </Box>
                    <Box sx={{border: 1, width: "39px", color: catalytic >= c ? "#3fd35f" : "#ff5a4d"}}>
                        <img src={catalyticStone} alt="Catalytic stone Amount" width="25px" height="27px"></img>
                        <br></br>{c}
                    </Box>
                </Grid>}
            </Button>
                </span>
            </Tooltip>
        );
    }

    const list = (anchor) => (
        <Box
          role="presentation"
        >
            <List className="shop-grid">
                <Tooltip disableInteractive title={
                    <React.Fragment>
                        {reward.canPrestige ?
                            <Typography>Reset back to Lvl 1 and get guardian stones for the XP you gained: <font color="aqua">+{reward.elemental} elemental</font> and <font color="yellow">+{reward.catalytic} catalytic</font> right now.</Typography>
                            : <Typography>Reach Runecraft level {PRESTIGE_LEVEL} to prestige.</Typography>}
                        <Typography variant="body2" sx={{ color: "#c8b99a" }}>
                            Next <font color="aqua">elemental</font> stone at {formatNumber(reward.next.elemental)} lifetime elemental XP (you have {formatNumber(reward.lifetime.elemental)}).
                            <br></br>
                            Next <font color="yellow">catalytic</font> stone at {formatNumber(reward.next.catalytic)} lifetime catalytic XP (you have {formatNumber(reward.lifetime.catalytic)}).
                        </Typography>
                        </React.Fragment>} arrow placement="top">
                        <span className="shop-feature" style={{width: "250px", display: "block"}}>
                    <Button sx={{border: 2, color: "gold", height: "80px", width: "250px", backgroundColor: "#151111"}} data-nolog disabled={!reward.canPrestige} onClick={handleClickOpen}>
                        <b>Prestige</b>&nbsp; <img src={Prestige} alt="Prestige" height="62px" width="32px"></img>
                    </Button>
                    <Dialog
                    open={open}
                    onClose={handleClose}>
                        <DialogTitle>
                            {"Advance to Prestige " + (prestige + 1) + "?"}
                        </DialogTitle>
                        <DialogContent>
                            <DialogContentText color="white" component="div">
                                You will reset all your progress. Guardian stones come from the XP you gain: XP at <font color="aqua">elemental</font> altars (and combination runes) earns elemental stones, XP at <font color="yellow">catalytic</font> altars earns catalytic stones. Each stone needs a little more lifetime XP than the last.
                                <table className="prestige-table">
                                    <tbody>
                                        <tr><th></th><th><font color="aqua">Elemental</font></th><th><font color="yellow">Catalytic</font></th></tr>
                                        <tr><td>XP this run</td><td>{formatNumber(reward.runXp.elemental)}</td><td>{formatNumber(reward.runXp.catalytic)}</td></tr>
                                        <tr><td>Stones from XP</td><td>+{reward.fromXp.elemental}</td><td>+{reward.fromXp.catalytic}</td></tr>
                                        <tr><td>Level {reward.level} milestones{reward.milestones.length ? " (" + reward.milestones.map(([l]) => l).join(", ") + ")" : ""}</td><td>+{reward.bonus}</td><td>+{reward.bonus}</td></tr>
                                        <tr className="prestige-total"><td>Total</td><td>+{reward.elemental}</td><td>+{reward.catalytic}</td></tr>
                                    </tbody>
                                </table>
                                Milestone bonuses (stones of each kind): {MILESTONES.map(([l, n]) => "level " + l + " +" + n).join(", ")}. You also get +{(reward.elemental + reward.catalytic) * BOOST_PER_STONE}% XP & runes permanently (+{BOOST_PER_STONE}% per stone).
                            </DialogContentText>
                        </DialogContent>
                        <DialogActions>
                            <Button onClick={handleClose} sx={{color: "red"}}>No</Button>
                            <Button onClick={() => {
                                remove(mode === "normal" ? "" : mode, reward.elemental, reward.catalytic, { ...reward.lifetime });
                            }} autoFocus sx={{color: "#3fd35f"}}>Yes</Button>
                        </DialogActions>
                    </Dialog>
                    </span>
                    </Tooltip>

                <React.Fragment>
                <br></br>
                <Box className="shop-section-title">
                    Upgrades
                </Box>

                <Tooltip disableInteractive title={
                    <React.Fragment>
                        {runecraftCape === 0 ? <Typography>Grants a bonus +1 to your runecrafting level.</Typography> : runecraftCape === 1 ? <Typography>Ignores the level requirement to craft runes.</Typography> : <Typography>Runecrafting Cape already trimmed.</Typography>}
                        </React.Fragment>} arrow placement="top">
                        <span style={{width: "250px", display: "block"}}>
                    <Button key={"auto click prestige"} sx={{border: 1, color: "green", height: "80px", width: "250px"}} disabled={runecraftCape > 1 ? true :
                    runecraftCape === 0 ? (elemental < PRICES.cape[0] || catalytic < PRICES.cape[1]) :
                    (elemental < PRICES.trimmedCape[0] || catalytic < PRICES.trimmedCape[1])} onClick={() => {
                        if (runecraftCape === 0) {
                            setElemental(elemental - PRICES.cape[0]);
                            setCatalytic(catalytic - PRICES.cape[1]);
                            setRunecraftCape(1);
                        } else {
                            setElemental(elemental - PRICES.trimmedCape[0]);
                            setCatalytic(catalytic - PRICES.trimmedCape[1]);
                            setRunecraftCape(2);
                        }
                    }}>
                        {runecraftCape >= 1 ? "Trimmed " : ""}Runecrafting Cape&nbsp; <img src={runecraftCape === 0 ? RunecraftCape : Prestige} alt="Runecrafting Cape" height="32px" width="32px"></img>
                        <Grid container spacing={0} direction="row" alignItems="center" justifyContent="center">
                        {runecraftCape === 0 ?
                        <React.Fragment>
                            <Box sx={{border: 1, width: "39px", color: runecraftCape === 2 ? "black" : elemental >= PRICES.cape[0] ? "#3fd35f" : "#ff5a4d"}} width="55px">
                            <img src={elementalStone} alt="Elemental stone Amount"></img>
                            <br></br>{PRICES.cape[0]}
                            </Box>

                            <Box sx={{border: 1, width: "39px", color: runecraftCape === 2 ? "black" : catalytic >= PRICES.cape[1] ? "#3fd35f" : "#ff5a4d"}}>
                            <img src={catalyticStone} alt="Catalytic stone Amount" width="25px" height="27px"></img>
                            <br></br>{PRICES.cape[1]}
                            </Box>
                        </React.Fragment>
                        :
                        <React.Fragment>
                        <Box sx={{border: 1, width: "39px", color: runecraftCape === 2 ? "black" : elemental >= PRICES.trimmedCape[0] ? "#3fd35f" : "#ff5a4d"}} width="55px">
                        <img src={elementalStone} alt="Elemental stone Amount"></img>
                        <br></br>{PRICES.trimmedCape[0]}
                        </Box>

                        <Box sx={{border: 1, width: "39px", color: runecraftCape === 2 ? "black" : catalytic >= PRICES.trimmedCape[1] ? "#3fd35f" : "#ff5a4d"}}>
                        <img src={catalyticStone} alt="Catalytic stone Amount" width="25px" height="27px"></img>
                        <br></br>{PRICES.trimmedCape[1]}
                        </Box>
                    </React.Fragment>}
                        </Grid>
                    </Button>
                    </span>
                </Tooltip>
                
                <br></br>

                <Tooltip disableInteractive title={
                    <React.Fragment>
                        <Typography>Allows you to runecraft two elemental runes from one essence, granting their combined XP.</Typography>
                        </React.Fragment>} arrow placement="top">
                        <span style={{width: "250px", display: "block"}}>
                    <Button key={"auto altar"} sx={{border: 1, color: "green", height: "80px", width: "250px"}} disabled={combination ? true : elemental < PRICES.binding[0] ? true : catalytic < PRICES.binding[1] ? true : false} onClick={() => {
                        setElemental(elemental - PRICES.binding[0]);
                        setCatalytic(catalytic - PRICES.binding[1]);
                        setCombination(true);
                    }}>
                        Binding Necklace&nbsp; <img src={bindingNecklace} alt="Binding Necklace" height="32px" width="32px"></img>
                        <Grid container spacing={0} direction="row" alignItems="center" justifyContent="center">
                        <Box sx={{border: 1, width: "39px", color: combination ? "black" : elemental >= PRICES.binding[0] ? "#3fd35f" : "#ff5a4d"}} width="55px">
                        <img src={elementalStone} alt="Elemental stone Amount"></img>
                        <br></br>{PRICES.binding[0]}
                        </Box>

                        <Box sx={{border: 1, width: "39px", color: combination ? "black" : catalytic >= PRICES.binding[1] ? "#3fd35f" : "#ff5a4d"}}>
                        <img src={catalyticStone} alt="Catalytic stone Amount" width="25px" height="27px"></img>
                        <br></br>{PRICES.binding[1]}
                        </Box>
                        </Grid>
                    </Button>
                    </span>
                </Tooltip>

                <br></br>

                <Tooltip disableInteractive title={
                    <React.Fragment>
                        <Typography>Doubles experience and runes gained from crafting elemental runes. Requires elemental runes and law runes to charge.</Typography>
                        </React.Fragment>} arrow placement="top">
                        <span style={{width: "250px", display: "block"}}>
                    <Button key={"auto altar"} sx={{border: 1, color: "green", height: "80px", width: "250px"}} disabled={ringofElements || elemental < PRICES.ring[0] || catalytic < PRICES.ring[1]} onClick={() => {
                        setElemental(elemental - PRICES.ring[0]);
                        setCatalytic(catalytic - PRICES.ring[1]);
                        setRingofElements(true);
                    }}>
                        Ring of the Elements&nbsp; <img src={Ring} alt="Ring of the elements" height="32px" width="32px"></img>
                        <Grid container spacing={0} direction="row" alignItems="center" justifyContent="center">
                        <Box sx={{border: 1, width: "39px", color: ringofElements ? "black" : elemental >= PRICES.ring[0] ? "#3fd35f" : "#ff5a4d"}} width="55px">
                        <img src={elementalStone} alt="Elemental stone Amount"></img>
                        <br></br>{PRICES.ring[0]}
                        </Box>

                        <Box sx={{border: 1, width: "39px", color: ringofElements ? "black" : catalytic >= PRICES.ring[1] ? "#3fd35f" : "#ff5a4d"}}>
                        <img src={catalyticStone} alt="Catalytic stone Amount" width="25px" height="27px"></img>
                        <br></br>{PRICES.ring[1]}
                        </Box>
                        </Grid>
                    </Button>
                    </span>
                </Tooltip>

                <br></br>

                <Tooltip disableInteractive title={
                    <React.Fragment>
                        {autoclick < 8 ? <Typography>Requires Essence Miner MAX.</Typography> : smashing < 3 ? <Typography>Auto mines {10 * (smashing + 1)} essence every second.</Typography> : <Typography>Upgrade MAXED.</Typography>}
                        </React.Fragment>} arrow placement="top">
                        <span style={{width: "250px", display: "block"}}>
                    <Button key={"auto click prestige"} sx={{border: 1, color: "green", height: "80px", width: "250px"}} disabled={autoclick < 8 ? true : smashing === 3 ? true :
                    elemental < PRICES.smashing[smashing][0] || catalytic < PRICES.smashing[smashing][1]} onClick={() => {
                        const [e, c] = PRICES.smashing[smashing];
                        setElemental(elemental - e);
                        setCatalytic(catalytic - c);
                        setSmashing(smashing + 1);
                    }}>
                        Smashing{smashing < 3 ? "!".repeat(smashing + 1) : " MAX"}&nbsp; <img src={smashing === 0 ? Smashing1 : smashing === 1 ? Smashing2 : Smashing3} alt="Smashing" height="32px" width="32px"></img>
                        <Grid container spacing={0} direction="row" alignItems="center" justifyContent="center">
                        {smashing < 3 ?
                        <React.Fragment>
                            <Box sx={{border: 1, width: "39px", color: elemental >= PRICES.smashing[smashing][0] ? "#3fd35f" : "#ff5a4d"}} width="55px">
                            <img src={elementalStone} alt="Elemental stone Amount"></img>
                            <br></br>{PRICES.smashing[smashing][0]}
                            </Box>

                            <Box sx={{border: 1, width: "39px", color: catalytic >= PRICES.smashing[smashing][1] ? "#3fd35f" : "#ff5a4d"}}>
                            <img src={catalyticStone} alt="Catalytic stone Amount" width="25px" height="27px"></img>
                            <br></br>{PRICES.smashing[smashing][1]}
                            </Box>
                        </React.Fragment>
                        : ""}
                        </Grid>
                    </Button>
                    </span>
                </Tooltip>
                
                <br></br>

                <Tooltip disableInteractive title={
                    <React.Fragment>
                        <Typography>50% chance to mine an extra essence with each click (also works with the autominer).</Typography>
                        </React.Fragment>} arrow placement="top">
                        <span style={{width: "250px", display: "block"}}>
                    <Button key={"auto altar"} sx={{border: 1, color: "green", height: "80px", width: "250px"}} disabled={primordial || elemental < PRICES.primordial[0] || catalytic < PRICES.primordial[1]} onClick={() => {
                        setElemental(elemental - PRICES.primordial[0]);
                        setCatalytic(catalytic - PRICES.primordial[1]);
                        setPrimordial(true);
                    }}>
                        Primordial Crystal <img src={primordialCrystal} alt="Primordial Crystal" height="32px" width="32px"></img>
                        <Grid container spacing={0} direction="row" alignItems="center" justifyContent="center">
                        <Box sx={{border: 1, width: "39px", color: primordial ? "black" : elemental >= PRICES.primordial[0] ? "#3fd35f" : "#ff5a4d"}} width="55px">
                        <img src={elementalStone} alt="Elemental stone Amount"></img>
                        <br></br>{PRICES.primordial[0]}
                        </Box>

                        <Box sx={{border: 1, width: "39px", color: primordial ? "black" : catalytic >= PRICES.primordial[1] ? "#3fd35f" : "#ff5a4d"}}>
                        <img src={catalyticStone} alt="Catalytic stone Amount" width="25px" height="27px"></img>
                        <br></br>{PRICES.primordial[1]}
                        </Box>
                        </Grid>
                    </Button>
                    </span>
                </Tooltip>

                <br></br>

                <Tooltip disableInteractive title={
                    <React.Fragment>
                        <Typography>Grants a random rune you can craft every time an essence is mined.</Typography>
                        <Typography variant="body2" sx={{color: "#c8b99a"}}>With the Trimmed Runecrafting Cape, it can grant any rune.</Typography>
                        </React.Fragment>} arrow placement="top">
                        <span style={{width: "250px", display: "block"}}>
                    <Button key={"auto altar"} sx={{border: 1, color: "green", height: "80px", width: "250px"}} disabled={pegasian || elemental < PRICES.pegasian[0] || catalytic < PRICES.pegasian[1]} onClick={() => {
                        setElemental(elemental - PRICES.pegasian[0]);
                        setCatalytic(catalytic - PRICES.pegasian[1]);
                        setPegasian(true);
                    }}>
                        Pegasian Crystal <img src={pegasianCrystal} alt="Pegasian Crystal" height="32px" width="32px"></img>
                        <Grid container spacing={0} direction="row" alignItems="center" justifyContent="center">
                        <Box sx={{border: 1, width: "39px", color: pegasian ? "black" : elemental >= PRICES.pegasian[0] ? "#3fd35f" : "#ff5a4d"}} width="55px">
                        <img src={elementalStone} alt="Elemental stone Amount"></img>
                        <br></br>{PRICES.pegasian[0]}
                        </Box>

                        <Box sx={{border: 1, width: "39px", color: pegasian ? "black" : catalytic >= PRICES.pegasian[1] ? "#3fd35f" : "#ff5a4d"}}>
                        <img src={catalyticStone} alt="Catalytic stone Amount" width="25px" height="27px"></img>
                        <br></br>{PRICES.pegasian[1]}
                        </Box>
                        </Grid>
                    </Button>
                    </span>
                </Tooltip>

                <br></br>

                <Tooltip disableInteractive title={
                    <React.Fragment>
                        <Typography>Grants double XP when runecrafting.</Typography>
                        </React.Fragment>} arrow placement="top">
                        <span style={{width: "250px", display: "block"}}>
                    <Button key={"auto altar"} sx={{border: 1, color: "green", height: "80px", width: "250px"}} disabled={eternal || elemental < PRICES.eternal[0] || catalytic < PRICES.eternal[1]} onClick={() => {
                        setElemental(elemental - PRICES.eternal[0]);
                        setCatalytic(catalytic - PRICES.eternal[1]);
                        setEternal(true);
                    }}>
                        Eternal Crystal <img src={eternalCrystal} alt="Eternal Crystal" height="32px" width="32px"></img>
                        <Grid container spacing={0} direction="row" alignItems="center" justifyContent="center">
                        <Box sx={{border: 1, width: "39px", color: eternal ? "black" : elemental >= PRICES.eternal[0] ? "#3fd35f" : "#ff5a4d"}} width="55px">
                        <img src={elementalStone} alt="Elemental stone Amount"></img>
                        <br></br>{PRICES.eternal[0]}
                        </Box>

                        <Box sx={{border: 1, width: "39px", color: eternal ? "black" : catalytic >= PRICES.eternal[1] ? "#3fd35f" : "#ff5a4d"}}>
                        <img src={catalyticStone} alt="Catalytic stone Amount" width="25px" height="27px"></img>
                        <br></br>{PRICES.eternal[1]}
                        </Box>

                        </Grid>
                    </Button>
                    </span>
                </Tooltip>

                <br></br>

                {renderLantern()}

                </React.Fragment>
            </List>
        </Box>
            )

    return (
        <ThemeProvider theme={theme}>
            <Box sx={{paddingBottom: "15px", mx: "auto", marginRight: "0.5%", marginLeft: "auto"}}>
                <Button variant="contained" color="prestige" className="osrs-button" onClick={toggleDrawer(true)}>Rift Shop</Button>
                <Dialog
                open={state}
                onClose={toggleDrawer(false)}
                maxWidth={false}
                PaperProps={{ className: "osrs-shop" }}>
                    <div className="shop-titlebar">
                        <span className="shop-title">Rift Shop</span>
                        <IconButton className="shop-close" onClick={toggleDrawer(false)} aria-label="Close shop" size="small"><CloseIcon fontSize="small" /></IconButton>
                    </div>
                    <div className="shop-body" onClickCapture={shopClickLogger}>
                        {list("left")}
                    </div>
                    <div className="shop-footer">
                        You have <img src={elementalStone} alt="" className="shop-footer-icon"></img><font color="aqua">{elemental}</font> elemental and <img src={catalyticStone} alt="" className="shop-footer-icon"></img><font color="yellow">{catalytic}</font> catalytic stones. Click an item to buy it.
                    </div>
                </Dialog>
            </Box>
        </ThemeProvider>
    )
}