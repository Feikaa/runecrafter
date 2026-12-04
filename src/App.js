import TitleSection from "./sections/TitleSection";
import ClickSection from "./sections/ClickSection";
import UpgradesSection from "./sections/UpgradesSection";
import RunecraftSection from "./sections/RunecraftSection";
import InventorySection from "./sections/InventorySection";
import XPSection from "./sections/XPSection";
import RunesSection from "./sections/RunesSection";
import ChooseSection from "./sections/ChooseSection";
import ChooseSectionCombo from "./sections/ChooseSectionCombo";
import PrestigeSection from "./sections/PrestigeSection";
import ModeSection from "./sections/ModeSection";
import './App.css';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Grid, Button, Dialog, DialogTitle, DialogContent, DialogActions, DialogContentText, createTheme, ThemeProvider, IconButton, FormLabel, RadioGroup, FormControl, FormControlLabel, Radio, TextField, Tooltip } from "@mui/material";
import Item from "./class/Item";
import useInterval from "react-useinterval";
import {ToastContainer, toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import SaveIcon from '@mui/icons-material/Save';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import FileUploadIcon from '@mui/icons-material/FileUpload';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import zmiIcon from "./icons/zmi.ico";
import ironmanIcon from "./icons/ironman.ico";
import LogSection from "./sections/LogSection";
import ScarSection from "./sections/ScarSection";
import { emptyExtracts } from "./extracts";
import { initLog } from "./logger";
import { PRESTIGE_LEVEL } from "./prestige";
import { loadValue, isSaveSkipped, reloadWithoutSaving, emptyStats, normalizeStats, addStats } from "./util";

// Autosave every 30 seconds (it also saves whenever the tab is hidden or closed).
const AUTOSAVE_MS = 30000;
const SAVE_PREFIX = "runecrafter-save:";

function App() {

  const notify = (message, type = "success") => {
    toast[type](message, {
      toastId: "save-" + message,
      position: "top-right",
      pauseOnFocusLoss: false,
      pauseOnHover: false,
      autoClose: 2000,
    });
  }

  // Modes
  const [mode] = useState(() => localStorage.getItem("mode") || "normal");
  const suffix = mode === "normal" ? "" : mode;
  const load = (key, fallback) => loadValue(key, suffix, fallback);

  // Each inventory slot remembers which essence it holds, so switching or buying
  // a new essence type doesn't have to empty the inventory.
  const [inventory, setInventory] = useState(() => {
    let types = load("inventoryitems", null);
    if (!Array.isArray(types)) {
      // Older saves only stored a count of the current essence type.
      const count = Math.min(28, Number(load("inventory", 0)) || 0);
      types = Array(count).fill(load("essenceType", "rune_essence"));
    }
    return types.slice(0, 28).map((type, i) => <Item key={i} item={type} />);
  });
  const [progress, setProgress] = useState(() => load("progress", 0));
  const [lvl, setLvl] = useState(() => load("lvl", 1));
  const [prestige] = useState(() => load("prestige", 0));
  // Start the game log once (logs "New run started" for a fresh save, then the session start).
  useState(() => initLog(suffix, `level ${lvl}, prestige ${prestige}, ${mode} mode`));
  const [pBoost] = useState(() => load("pBoost", 0));
  const [xp, setXp] = useState(() => load("xp", 0));
  const [totalxp, setTotalxp] = useState(() => load("totalxp", 0));
  const [nextxp, setNextxp] = useState(0);

  const [air, setAir] = useState(() => load("air", 0));
  const [earth, setEarth] = useState(() => load("earth", 0));
  const [water, setWater] = useState(() => load("water", 0));
  const [fire, setFire] = useState(() => load("fire", 0));
  const [astral, setAstral] = useState(() => load("astral", 0));
  const [cosmic, setCosmic] = useState(() => load("cosmic", 0));
  const [law, setLaw] = useState(() => load("law", 0));
  const [blood, setBlood] = useState(() => load("blood", 0));
  const [wrath, setWrath] = useState(() => load("wrath", 0));

  const [elemental, setElemental] = useState(() => load("elemental", 0));
  const [catalytic, setCatalytic] = useState(() => load("catalytic", 0));

  const [runename, setRunename] = useState('none');
  const [extra, setExtra] = useState(() => load("extra", 0));
  // Essence type in the pouches. If types get mixed it keeps the lower-XP one.
  const [pouchType, setPouchType] = useState(() => load("pouchtype", ""));

  const [autoclick, setAutoclick] = useState(() => load("autoclick", 0));
  const [airLvl, setAirLvl] = useState(() => load("airlvl", 0));
  const [earthLvl, setEarthLvl] = useState(() => load("earthlvl", 0));
  const [waterLvl, setWaterLvl] = useState(() => load("waterlvl", 0));
  const [fireLvl, setFireLvl] = useState(() => load("firelvl", 0));
  const [astralLvl, setAstralLvl] = useState(() => load("astrallvl", 0));
  const [lawLvl, setLawLvl] = useState(() => load("lawlvl", 0));
  const [bloodLvl, setBloodLvl] = useState(() => load("bloodlvl", 0));
  const [wrathLvl, setWrathLvl] = useState(() => load("wrathlvl", 0));
  const [autoaltar, setAutoaltar] = useState(() => mode === "zmi" ? 0 : load("autoaltar", 0));
  const [pouch, setPouch] = useState(() => load("pouch", 0));
  const [essenceType, setEssenceType] = useState(() => load("essenceType", "rune_essence"));
  const [daeyalt, setDaeyalt] = useState(() => load("daeyalt", false));
  const [dark, setDark] = useState(() => load("dark", false));
  // The Scar: runic extracts (reset on prestige)
  const [scar, setScar] = useState(() => load("scar", false));
  const [tainted, setTainted] = useState(() => load("tainted", 0));
  const [extracts, setExtracts] = useState(() => ({ ...emptyExtracts(), ...(load("extracts", {}) || {}) }));
  const [useExtracts, setUseExtracts] = useState(() => load("useextracts", true));
  // Abyssal lantern (Rift Shop, kept through prestige): level 0-4 and the lit log
  const [lantern, setLantern] = useState(() => load("lantern", 0));
  const [lanternLog, setLanternLog] = useState(() => load("lanternlog", ""));

  const [hat, setHat] = useState(() => load("hat", 0));
  const [top, setTop] = useState(() => load("top", 0));
  const [bottom, setBottom] = useState(() => load("bottom", 0));
  const [boots, setBoots] = useState(() => load("boots", 0));
  const [airGloves, setAirGloves] = useState(() => load("airgloves", 0));
  const [earthGloves, setEarthGloves] = useState(() => load("earthgloves", 0));
  const [waterGloves, setWaterGloves] = useState(() => load("watergloves", 0));
  const [fireGloves, setFireGloves] = useState(() => load("firegloves", 0));
  const [bloodEssence, setBloodEssence] = useState(() => load("bloodEssence", 0));
  const [lawOutfit, setLawOutfit] = useState(() => load("lawoutfit", 0));
  const [bloodOutfit, setBloodOutfit] = useState(() => load("bloodoutfit", 0));
  const [wrathOutfit, setWrathOutfit] = useState(() => load("wrathoutfit", 0));
  const [infinityOutfit, setInfinityOutfit] = useState(() => load("infinityoutfit", 0));
  // You can only carry one battlestaff at a time.
  const [battlestaff, setBattlestaff] = useState(() => Math.min(1, load("battlestaff", 0)));
  const [timer, setTimer] = useState(() => load("timer", 0));
  const [ouraniaAltar, setOuraniaAltar] = useState(() => mode === "zmi" ? true : load("ouraniaaltar", false));
  const [elementalOffer, setElementalOffer] = useState(() => load("elementaloffer", false));
  const [catalyticOffer, setCatalyticOffer] = useState(() => load("catalyticoffer", false));

  // Prestige Upgrades
  const [runecraftCape, setRunecraftCape] = useState(() => load("runecraftcape", 0));
  const [combination, setCombination] = useState(() => mode === "zmi" ? false : load("combination", false));
  const [ringofElements, setRingofElements] = useState(() => load("ringoftheelements", false));
  const [ringCharge, setRingCharge] = useState(() => load("ringcharge", 0));
  const [smashing, setSmashing] = useState(() => load("smashing", 0));
  const [primordial, setPrimordial] = useState(() => load("primordial", false));
  const [pegasian, setPegasian] = useState(() => load("pegasian", false));
  const [eternal, setEternal] = useState(() => load("eternal", false));
  const [staff, setStaff] = useState(() => load("staff", ""));

  // Statistics. Lifetime stats are saved (and survive prestige); session stats reset on reload.
  const [stats, setStats] = useState(() => {
    const saved = load("stats", null);
    if (saved) return normalizeStats(saved);
    // Saves from before stats existed: start lifetime XP from the current XP.
    return { ...emptyStats(), xp: load("totalxp", 0) };
  });
  const [sessionStats, setSessionStats] = useState(emptyStats);
  const recordStats = useCallback((delta) => {
    setStats((st) => addStats(st, delta));
    setSessionStats((st) => addStats(st, delta));
  }, []);

  const [bonus, setBonus] = useState(1);
  const [mute, setMute] = useState(() => localStorage.getItem("mute") === "true");

  const [open, setOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [exportText, setExportText] = useState("");
  const [importText, setImportText] = useState("");

  useEffect(() => {
    localStorage.setItem("mute", JSON.stringify(mute));
  }, [mute]);

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#ff981f" },
  },
  components: {
      MuiDialog: {
          styleOverrides: {
              paper: {
                  backgroundColor: "#2e2820",
                  backgroundImage: "none",
                  border: "2px solid #5a4d3b",
                  color: "white",
              }
          }
      }
  }
})

  function save() {
    if (isSaveSkipped()) return;
    const values = {
      inventory: inventory.length, inventoryitems: inventory.map((item) => item.props.item), pouchtype: pouchType, progress, lvl, prestige, pBoost, xp, totalxp,
      air, earth, water, fire, astral, cosmic, law, blood, wrath,
      elemental, catalytic, extra,
      airgloves: airGloves, earthgloves: earthGloves, watergloves: waterGloves, firegloves: fireGloves,
      airlvl: airLvl, earthlvl: earthLvl, waterlvl: waterLvl, firelvl: fireLvl,
      astrallvl: astralLvl, lawlvl: lawLvl, bloodlvl: bloodLvl, wrathlvl: wrathLvl,
      autoclick, pouch, hat, top, bottom, boots, bloodEssence,
      lawoutfit: lawOutfit, bloodoutfit: bloodOutfit, wrathoutfit: wrathOutfit, infinityoutfit: infinityOutfit,
      battlestaff, timer,
      runecraftcape: runecraftCape, ringoftheelements: ringofElements, ringcharge: ringCharge,
      smashing, primordial, pegasian, eternal,
      elementaloffer: elementalOffer, catalyticoffer: catalyticOffer,
      daeyalt, dark, stats,
      scar, tainted, extracts, useextracts: useExtracts,
      lantern, lanternlog: lanternLog,
    };
    if (mode !== "zmi") {
      values.autoaltar = autoaltar;
      values.ouraniaaltar = ouraniaAltar;
      values.combination = combination;
    }
    for (const [key, value] of Object.entries(values)) {
      localStorage.setItem(key + suffix, JSON.stringify(value));
    }
    // These two have always been stored as plain strings.
    localStorage.setItem("staff" + suffix, staff);
    localStorage.setItem("essenceType" + suffix, essenceType);
  }

  // Always call the latest save() from timers / page events.
  const saveRef = useRef(save);
  saveRef.current = save;

  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === "hidden") saveRef.current();
    };
    const onUnload = () => saveRef.current();
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("beforeunload", onUnload);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("beforeunload", onUnload);
    };
  }, []);

  useEffect(() => {
    const favicon = document.getElementById("favicon");
    if (!favicon) return;
    if (mode === "zmi") {
      favicon.href = zmiIcon;
    } else if (mode === "ironman") {
      favicon.href = ironmanIcon;
    }
  }, [mode]);

  // Show level & progress in the tab title so you can keep an eye on it from another tab.
  useEffect(() => {
    document.title = `Lvl ${lvl} (${progress}%) - Runecrafter`;
  }, [lvl, progress]);

  const handleRadioChange = (event) => {
    setEssenceType(event.target.value);
  }

  // Empty pouches have no essence type.
  useEffect(() => {
    if (extra === 0 && pouchType !== "") setPouchType("");
  }, [extra, pouchType]);

  const openExport = () => {
    save();
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      data[key] = localStorage.getItem(key);
    }
    setExportText(SAVE_PREFIX + btoa(unescape(encodeURIComponent(JSON.stringify(data)))));
    setExportOpen(true);
  }

  const doImport = () => {
    try {
      let text = importText.trim();
      if (text.startsWith(SAVE_PREFIX)) text = text.slice(SAVE_PREFIX.length);
      const data = JSON.parse(decodeURIComponent(escape(atob(text))));
      if (typeof data !== "object" || data === null || !("mode" in data || "lvl" in data)) {
        throw new Error("not a save");
      }
      localStorage.clear();
      for (const [key, value] of Object.entries(data)) {
        localStorage.setItem(key, value);
      }
      reloadWithoutSaving();
    } catch (e) {
      notify("That doesn't look like a valid save.", "error");
    }
  }

  // Autosave
  useInterval(() => {
    save();
  }, AUTOSAVE_MS);

  // Cooldown timer for rune generation
  useInterval(() => {
    if (infinityOutfit === 5 && timer > 0) {
      setTimer((t) => Math.max(0, t - 1));
    }
  }, 1000)

  return (
    <ThemeProvider theme={theme}>
    <div className="App">
    <ToastContainer theme="dark" />
      <div className="top-bar">
        <div className="top-bar-group">
          <Tooltip disableInteractive title="Save (also autosaves every 30s and when you leave)">
            <Button className="osrs-button header-button" startIcon={<SaveIcon />} onClick={() => { save(); notify("Progress Saved!"); }}>Save</Button>
          </Tooltip>
          <LogSection />
          <Tooltip disableInteractive title={mute ? "Unmute" : "Mute"}>
            <IconButton className="osrs-icon-button" color="primary" onClick={() => setMute(!mute)}>
              {mute ? <VolumeOffIcon /> : <VolumeUpIcon />}
            </IconButton>
          </Tooltip>
          <Tooltip disableInteractive title="Export save (backup / move to another browser)">
            <IconButton className="osrs-icon-button" color="primary" onClick={openExport}><FileDownloadIcon /></IconButton>
          </Tooltip>
          <Tooltip disableInteractive title="Import save">
            <IconButton className="osrs-icon-button" color="primary" onClick={() => { setImportText(""); setImportOpen(true); }}><FileUploadIcon /></IconButton>
          </Tooltip>
        </div>
        <div className="top-bar-group">
          <Button className="osrs-button header-button danger" color="error" startIcon={<RestartAltIcon />} onClick={() => setOpen(true)}>Reset</Button>
        </div>
      </div>


        <Dialog open={open} onClose={() => setOpen(false)}>
            <DialogTitle color="red">
                {"Reset ALL progress?"}
            </DialogTitle>
            <DialogContent>
                <DialogContentText color="white">
                    You will reset all your progress in every mode. You will lose all your runes, levels, upgrades, and prestige.
                    Consider exporting your save first.
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={() => setOpen(false)} sx={{color: "white"}} autoFocus>Cancel</Button>
                <Button onClick={() => {
                    localStorage.clear();
                    reloadWithoutSaving();
                }} color="error" variant="contained">Reset everything</Button>
            </DialogActions>
        </Dialog>

        <Dialog open={exportOpen} onClose={() => setExportOpen(false)} fullWidth maxWidth="sm">
            <DialogTitle>Export save</DialogTitle>
            <DialogContent>
                <DialogContentText color="white" sx={{ mb: 1 }}>
                    Copy this text somewhere safe. You can paste it into Import to restore your progress (all modes).
                </DialogContentText>
                <TextField value={exportText} multiline rows={6} fullWidth InputProps={{ readOnly: true }} onFocus={(e) => e.target.select()} />
            </DialogContent>
            <DialogActions>
                <Button onClick={() => {
                    navigator.clipboard.writeText(exportText).then(() => notify("Copied to clipboard!"), () => notify("Couldn't copy, select the text and copy it manually.", "error"));
                }}>Copy</Button>
                <Button onClick={() => setExportOpen(false)} sx={{color: "white"}}>Close</Button>
            </DialogActions>
        </Dialog>

        <Dialog open={importOpen} onClose={() => setImportOpen(false)} fullWidth maxWidth="sm">
            <DialogTitle>Import save</DialogTitle>
            <DialogContent>
                <DialogContentText color="white" sx={{ mb: 1 }}>
                    Paste an exported save. <font color="red">This replaces your current progress in every mode.</font>
                </DialogContentText>
                <TextField value={importText} onChange={(e) => setImportText(e.target.value)} multiline rows={6} fullWidth autoFocus placeholder={SAVE_PREFIX + "..."} />
            </DialogContent>
            <DialogActions>
                <Button onClick={() => setImportOpen(false)} sx={{color: "white"}}>Cancel</Button>
                <Button onClick={doImport} variant="contained" disabled={importText.trim() === ""}>Import</Button>
            </DialogActions>
        </Dialog>
      <TitleSection mode={mode}/>
      <Grid container spacing={0} direction="row" alignItems="center" justifyContent="center">
      {(mode !== "ironman" && (lvl >= PRESTIGE_LEVEL || prestige >= 1)) ? <PrestigeSection lantern={lantern} setLantern={setLantern} setLanternLog={setLanternLog} stats={stats} totalxp={totalxp} prestige={prestige} pBoost={pBoost} lvl={lvl} elemental={elemental} catalytic={catalytic} setElemental={setElemental} setCatalytic={setCatalytic}
                                                     air={air} setAir={setAir} earth={earth} setEarth={setEarth} water={water} setWater={setWater} fire={fire} setFire={setFire} astral={astral} setAstral={setAstral} cosmic={cosmic} setCosmic={setCosmic}
                                                     law={law} setLaw={setLaw} blood={blood} setBlood={setBlood} wrath={wrath} setWrath={setWrath}
                                                     mode={mode} saveGame={() => saveRef.current()}
                                                     runecraftCape={runecraftCape} setRunecraftCape={setRunecraftCape}
                                                     combination={combination} setCombination={setCombination}
                                                     ringofElements={ringofElements} setRingofElements={setRingofElements}
                                                     autoclick={autoclick}
                                                     smashing={smashing} setSmashing={setSmashing}
                                                     primordial={primordial} setPrimordial={setPrimordial}
                                                     pegasian={pegasian} setPegasian={setPegasian}
                                                     eternal={eternal} setEternal={setEternal} setEssenceType={setEssenceType}
                                                     lawOutfit={lawOutfit} bloodOutfit={bloodOutfit} wrathOutfit={wrathOutfit}
                                                     staff={staff} setStaff={setStaff}/> : ""}
      {<ModeSection lvl={lvl} prestige={prestige} mode={mode} air={air} earth={earth} water={water} fire={fire} astral={astral} law={law} blood={blood} wrath={wrath}></ModeSection> }
      <UpgradesSection lvl={lvl} prestige={prestige} air={air} setAir={setAir} earth={earth} setEarth={setEarth} water={water} setWater={setWater} fire={fire} setFire={setFire} astral={astral} setAstral={setAstral} cosmic={cosmic} setCosmic={setCosmic}
                       law={law} setLaw={setLaw} blood={blood} setBlood={setBlood} wrath={wrath} setWrath={setWrath} combination={combination}
                       autoclick={autoclick} setAutoclick={setAutoclick}
                       airLvl={airLvl} setAirLvl={setAirLvl} earthLvl={earthLvl} setEarthLvl={setEarthLvl} waterLvl={waterLvl} setWaterLvl={setWaterLvl} fireLvl={fireLvl} setFireLvl={setFireLvl}
                       astralLvl={astralLvl} setAstralLvl={setAstralLvl} lawLvl={lawLvl} setLawLvl={setLawLvl} bloodLvl={bloodLvl} setBloodLvl={setBloodLvl} wrathLvl={wrathLvl} setWrathLvl={setWrathLvl}
                       autoaltar={autoaltar} setAutoaltar={setAutoaltar}
                       pouch={pouch} setPouch={setPouch}
                       airGloves={airGloves} setAirGloves={setAirGloves} earthGloves={earthGloves} setEarthGloves={setEarthGloves} waterGloves={waterGloves} setWaterGloves={setWaterGloves} fireGloves={fireGloves} setFireGloves={setFireGloves}
                       daeyalt={daeyalt} setDaeyalt={setDaeyalt} dark={dark} setDark={setDark} bloodEssence={bloodEssence} setBloodEssence={setBloodEssence}
                       hat={hat} setHat={setHat}
                       top={top} setTop={setTop}
                       bottom={bottom} setBottom={setBottom}
                       boots={boots} setBoots={setBoots}
                       lawOutfit={lawOutfit} setLawOutfit={setLawOutfit}
                       bloodOutfit={bloodOutfit} setBloodOutfit={setBloodOutfit}
                       wrathOutfit={wrathOutfit} setWrathOutfit={setWrathOutfit}
                       infinityOutfit={infinityOutfit} setInfinityOutfit={setInfinityOutfit}
                       elementalOffer={elementalOffer} setElementalOffer={setElementalOffer} catalyticOffer={catalyticOffer} setCatalyticOffer={setCatalyticOffer}
                       essenceType={essenceType} setEssenceType={setEssenceType} setInventory={setInventory} setExtra={setExtra} staff={staff} setStaff={setStaff}
                       battlestaff={battlestaff} setBattlestaff={setBattlestaff}
                       scar={scar} setScar={setScar}
                       ouraniaAltar={ouraniaAltar} setOuraniaAltar={setOuraniaAltar} mode={mode}/>
      {scar && mode !== "zmi" ? <ScarSection tainted={tainted} setTainted={setTainted} extracts={extracts} setExtracts={setExtracts}
                       useExtracts={useExtracts} setUseExtracts={setUseExtracts}
                       runes={{ fire, cosmic, law }} setRunes={{ fire: setFire, cosmic: setCosmic, law: setLaw }}/> : ""}
      {autoaltar > 0 ? (!combination ? <ChooseSection runename={runename} setRunename={setRunename} autoaltar={autoaltar} ouraniaAltar={ouraniaAltar}/> : <ChooseSectionCombo runename={runename} setRunename={setRunename} autoaltar={autoaltar} ouraniaAltar={ouraniaAltar}/>) : ""}
      </Grid>
      <XPSection progress={progress} lvl={lvl} xp={xp} prestige={prestige} pBoost={pBoost} totalxp={totalxp} nextxp={nextxp} setNextxp={setNextxp} runecraftCape={runecraftCape}/>
      <RunesSection prestige={prestige} air={air} earth={earth} water={water} fire={fire} astral={astral} cosmic={cosmic} law={law} setLaw={setLaw} blood={blood} setBlood={setBlood} wrath={wrath} setWrath={setWrath} 
                    elemental={elemental} catalytic={catalytic}
                    bonus={bonus} hat={hat} top={top} bottom={bottom} boots={boots}
                    lawOutfit={lawOutfit} bloodOutfit={bloodOutfit} wrathOutfit={wrathOutfit} infinityOutfit={infinityOutfit}
                    staff={staff}
                    timer={timer} setTimer={setTimer}/>
      {(!daeyalt && !dark && !(scar && mode !== "zmi")) ? "" : <FormControl className="panel essence-picker">
        <FormLabel sx={{ color: "#ff981f", textAlign: "left", "&.Mui-focused": { color: "#ff981f" } }}>Essence</FormLabel>
        <RadioGroup
          className="essence-options"
          value={essenceType}
          onChange={handleRadioChange}>
          <FormControlLabel value="rune_essence" control={<Radio size="small" />} label="Rune"></FormControlLabel>
          {daeyalt ? <FormControlLabel value="daeyalt_essence" control={<Radio size="small" />} label="Daeyalt (1.5x XP)"></FormControlLabel> : ""}
          {dark ? <FormControlLabel value="dark_essence" control={<Radio size="small" />} label="Dark (2x XP)"></FormControlLabel> : ""}
          {scar && mode !== "zmi" ? <FormControlLabel value="tainted_essence" control={<Radio size="small" />} label="Tainted (for extracts)"></FormControlLabel> : ""}
        </RadioGroup>
      </FormControl>}
      <ClickSection setTainted={setTainted} lvl={lvl} runecraftCape={runecraftCape} recordStats={recordStats} pouchType={pouchType} setPouchType={setPouchType} mute={mute} inventory={inventory} setInventory={setInventory} autoclick={autoclick} smashing={smashing} pouch={pouch} extra={extra} setExtra={setExtra} essenceType={essenceType}
                    primordial={primordial} pegasian={pegasian}
                    air={air} setAir={setAir} earth={earth} setEarth={setEarth} water={water} setWater={setWater} fire={fire} setFire={setFire} astral={astral} setAstral={setAstral} cosmic={cosmic} setCosmic={setCosmic}
                    law={law} setLaw={setLaw} blood={blood} setBlood={setBlood} wrath={wrath} setWrath={setWrath}
                    bonus={bonus}
                    bloodOutfit={bloodOutfit} lawOutfit={lawOutfit} wrathOutfit={wrathOutfit} infinityOutfit={infinityOutfit}/>
      <RunecraftSection lanternLog={lanternLog} extracts={extracts} setExtracts={setExtracts} useExtracts={useExtracts} recordStats={recordStats} pouchType={pouchType} mute={mute} lvl={lvl} setLvl={setLvl} prestige={prestige} pBoost={pBoost} inventory={inventory} setInventory={setInventory} xp={xp} setXp={setXp} totalxp={totalxp} setTotalxp={setTotalxp} 
                        progress={progress} setProgress={setProgress}
                        air={air} setAir={setAir} earth={earth} setEarth={setEarth} water={water} setWater={setWater} fire={fire} setFire={setFire} astral={astral} setAstral={setAstral} cosmic={cosmic} setCosmic={setCosmic}
                        law={law} setLaw={setLaw} blood={blood} setBlood={setBlood} wrath={wrath} setWrath={setWrath}
                        airLvl={airLvl} earthLvl={earthLvl} waterLvl={waterLvl} fireLvl={fireLvl}
                        astralLvl={astralLvl} lawLvl={lawLvl} bloodLvl={bloodLvl} wrathLvl={wrathLvl}
                        airGloves={airGloves} setAirGloves={setAirGloves} earthGloves={earthGloves} setEarthGloves={setEarthGloves} waterGloves={waterGloves} setWaterGloves={setWaterGloves} fireGloves={fireGloves} setFireGloves={setFireGloves}
                        autoaltar={autoaltar} runename={runename}
                        pouch={pouch} extra={extra} setExtra={setExtra}
                        hat={hat} top={top} bottom={bottom} boots={boots} bonus={bonus} setBonus={setBonus} lawOutfit={lawOutfit} bloodOutfit={bloodOutfit} wrathOutfit={wrathOutfit} infinityOutfit={infinityOutfit}
                        runecraftCape={runecraftCape}
                        essenceType={essenceType} ouraniaAltar={ouraniaAltar} bloodEssence={bloodEssence} setBloodEssence={setBloodEssence}
                        eternal={eternal}
                        combination={combination} mode={mode}
                        staff={staff} setStaff={setStaff}
                        battlestaff={battlestaff} setBattlestaff={setBattlestaff}
                        ringofElements={ringofElements} ringCharge={ringCharge} setRingCharge={setRingCharge}/>
      <InventorySection lantern={lantern} lanternLog={lanternLog} setLanternLog={setLanternLog} tainted={tainted} extracts={extracts} useExtracts={useExtracts} stats={stats} sessionStats={sessionStats} inventory={inventory} extra={extra} pouch={pouch} lawOutfit={lawOutfit} bloodOutfit={bloodOutfit} wrathOutfit={wrathOutfit} battlestaff={battlestaff} bloodEssence={bloodEssence}
                        air={air} setAir={setAir} earth={earth} setEarth={setEarth} water={water} setWater={setWater} fire={fire} setFire={setFire} astral={astral} setAstral={setAstral} cosmic={cosmic} setCosmic={setCosmic}
                        law={law} setLaw={setLaw} blood={blood} setBlood={setBlood} wrath={wrath} setWrath={setWrath}
                        mute={mute} staff={staff}
                        airGloves={airGloves} earthGloves={earthGloves} waterGloves={waterGloves} fireGloves={fireGloves} ringofElements={ringofElements} ringCharge={ringCharge} setRingCharge={setRingCharge}
                        elementalOffer={elementalOffer} catalyticOffer={catalyticOffer}/>
    </div>
    </ThemeProvider>
  );
}

export default App;
