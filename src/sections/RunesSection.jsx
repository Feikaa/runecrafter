import { Box, Grid, Tooltip, Typography, Button, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions } from "@mui/material";
import airRune from "../icons/air_rune_small.png";
import earthRune from "../icons/earth_rune_small.png";
import waterRune from "../icons/water_rune_small.png";
import fireRune from "../icons/fire_rune_small.png";
import astralRune from "../icons/astral_rune_small.png";
import lawRune from "../icons/law_rune_small.png";
import bloodRune from "../icons/blood_rune_small.png";
import wrathRune from "../icons/wrath_rune_small.png";
import elementalStone from "../icons/elemental_stone_small.png";
import catalyticStone from "../icons/catalytic_stone_small.png";
import eyeHat from "../icons/hat_of_the_eye.png";
import eyeTop from "../icons/top_of_the_eye.png";
import eyeBottom from "../icons/bottom_of_the_eye.png";
import eyeBoots from "../icons/boots_of_the_eye.png";
import masterHat from "../icons/master_hat.png";
import masterTop from "../icons/master_top.png";
import masterBottom from "../icons/master_bottom.png";
import masterBoots from "../icons/master_boots.png";
import lawHead from "../icons/law_head.png";
import lawTop from "../icons/law_top.png";
import lawBottom from "../icons/law_bottom.png";
import lawHands from "../icons/law_hands.png";
import lawBoots from "../icons/law_boots.png";
import bloodHead from "../icons/blood_head.png";
import bloodTop from "../icons/blood_top.png";
import bloodBottom from "../icons/blood_bottom.png";
import bloodHands from "../icons/blood_hands.png";
import bloodBoots from "../icons/blood_boots.png";
import wrathHead from "../icons/wrath_head.png";
import wrathTop from "../icons/wrath_top.png";
import wrathBottom from "../icons/wrath_bottom.png";
import wrathHands from "../icons/wrath_hands.png";
import wrathBoots from "../icons/wrath_boots.png";
import infinityHead from "../icons/infinity_head.png";
import infinityTop from "../icons/infinity_top.png";
import infinityBottom from "../icons/infinity_bottom.png";
import infinityHands from "../icons/infinity_hands.png";
import infinityBoots from "../icons/infinity_boots.png";
import airStaff from "../icons/air_staff.png";
import earthStaff from "../icons/earth_staff.png";
import waterStaff from "../icons/water_staff.png";
import fireStaff from "../icons/fire_staff.png";
import astralStaff from "../icons/astral_staff.png";
import lawStaff from "../icons/law_staff.png";
import bloodStaff from "../icons/blood_staff.png";
import wrathStaff from "../icons/wrath_staff.png";
import cosmicRune from "../icons/cosmic_rune_small.png";
import React, {useState} from "react";
import { formatNumber, formatStack, stackColor } from "../util";
import { createTheme } from "@mui/material";
import { ThemeProvider } from "@mui/system";

const RUNE_LIST = [
  ["air", airRune, airStaff], ["earth", earthRune, earthStaff], ["water", waterRune, waterStaff], ["fire", fireRune, fireStaff],
  ["cosmic", cosmicRune, null], ["astral", astralRune, astralStaff], ["law", lawRune, lawStaff], ["blood", bloodRune, bloodStaff], ["wrath", wrathRune, wrathStaff],
];

export default function RunesSection(props) {

  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  }
  const handleClose = () => {
    setOpen(false);
  }

  const theme = createTheme({
    palette: {
        action: {
            disabled: "red"
        }
    },
    components: {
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

    const prestige = props.prestige;
    const elemental = props.elemental;
    const catalytic = props.catalytic;

    const air = props.air;
    const earth = props.earth;
    const water = props.water;
    const fire = props.fire;
    const astral = props.astral;
    const law = props.law;
    const setLaw = props.setLaw;
    const blood = props.blood;
    const setBlood = props.setBlood;
    const wrath = props.wrath;
    const setWrath = props. setWrath;
    const bonus = props.bonus;
    const hat = props.hat;
    const top = props.top;
    const bottom = props.bottom;
    const boots = props.boots;

    const lawOutfit = props.lawOutfit;
    const bloodOutfit = props.bloodOutfit;
    const wrathOutfit = props.wrathOutfit;
    const infinityOutfit = props.infinityOutfit;

    const staff = props.staff;
    const runes = { air, earth, water, fire, astral, cosmic: props.cosmic || 0, law, blood, wrath };

    const timer = props.timer;
    const setTimer = props.setTimer;

    return (
      <ThemeProvider theme={theme}>
        <Box sx={{color: "white"}}>
            <div className="rune-pouch">
            {RUNE_LIST.map(([name, icon, staffIcon]) => (
              staff === name ?
                <Tooltip disableInteractive key={name} arrow title={<Typography>{name.charAt(0).toUpperCase() + name.slice(1)} staff: unlimited {name} runes</Typography>}>
                  <div className="rune-slot">
                    <img src={staffIcon} alt={name + " staff"}></img>
                    <span className="rune-count" style={{color: "#00ff80"}}>&infin;</span>
                  </div>
                </Tooltip>
              :
                <Tooltip disableInteractive key={name} arrow title={<Typography>{formatNumber(runes[name])} {name} runes</Typography>}>
                  <div className="rune-slot">
                    <img src={icon} alt={name + " runes"}></img>
                    <span className="rune-count" style={{color: stackColor(runes[name])}}>{formatStack(runes[name])}</span>
                  </div>
                </Tooltip>
            ))}
            {prestige >= 1 ?
            <React.Fragment>
              <div className="rune-pouch-divider"></div>
              <Tooltip disableInteractive arrow title={<Typography>{formatNumber(elemental)} elemental stones</Typography>}>
                <div className="rune-slot">
                  <img src={elementalStone} alt="Elemental stones"></img>
                  <span className="rune-count" style={{color: stackColor(elemental)}}>{formatStack(elemental)}</span>
                </div>
              </Tooltip>
              <Tooltip disableInteractive arrow title={<Typography>{formatNumber(catalytic)} catalytic stones</Typography>}>
                <div className="rune-slot">
                  <img src={catalyticStone} alt="Catalytic stones" width="25px" height="27px"></img>
                  <span className="rune-count" style={{color: stackColor(catalytic)}}>{formatStack(catalytic)}</span>
                </div>
              </Tooltip>
            </React.Fragment>
            :
            ""}
            </div>

            <Grid container spacing={0} direction="row" alignItems="center" justifyContent="center">
            {hat === 1 ? <Box border={bonus > 1 ? 1 : 0} sx={{width: "39px"}}><img src={eyeHat} alt="Eye Hat" height="32px" width="32px"></img></Box> : hat === 2 ? <Box border={bonus > 1 ? 1 : 0} sx={{width: "39px"}}><img src={masterHat} alt="Master Hat" height="32px" width="32px"></img></Box> : ""}
            {top === 1 ? <Box border={bonus > 1 ? 1 : 0} sx={{width: "39px"}}><img src={eyeTop} alt="Eye Top" height="32px" width="32px"></img></Box> : top === 2 ? <Box border={bonus > 1 ? 1 : 0} sx={{width: "39px"}}><img src={masterTop} alt="Master Top" height="32px" width="32px"></img></Box> : ""}
            {bottom === 1 ? <Box border={bonus > 1 ? 1 : 0} sx={{width: "39px"}}><img src={eyeBottom} alt="Eye Bottom" height="32px" width="32px"></img></Box> : bottom === 2 ? <Box border={bonus > 1 ? 1 : 0} sx={{width: "39px"}}><img src={masterBottom} alt="Master Bottom" height="32px" width="32px"></img></Box> : ""}
            {boots === 1 ? <Box border={bonus > 1 ? 1 : 0} sx={{width: "39px"}}><img src={eyeBoots} alt="Eye Boots" height="32px" width="32px"></img></Box> : boots === 2 ? <Box border={bonus > 1 ? 1 : 0} sx={{width: "39px"}}><img src={masterBoots} alt="Master Boots" height="32px" width="32px"></img></Box> : ""}
            {bonus > 1 ? <Box sx={{color: "green"}}>+{bonus >= 1.6 ? Math.round(((bonus - 0.2) - 1) * 100) : Math.round((bonus - 1) * 100)}% Runes<br></br>{[hat, top, bottom, boots].reduce((a, f) => a + Math.floor(f/2), 0) > 0 ? <React.Fragment>+{[hat, top, bottom, boots].reduce((a, f) => a + Math.floor(f/2), 0)}% XP</React.Fragment> : ""}</Box>: ""}
            {bonus >= 1.6 ? <Box sx={{color: "gold"}}>&nbsp;+20% Set Bonus!<br></br> {[hat, top, bottom, boots].reduce((a, f) => a + Math.floor(f/2), 0) === 4 ? <React.Fragment>+1% Set Bonus!</React.Fragment> : [hat, top, bottom, boots].reduce((a, f) => a + Math.floor(f/2), 0) > 0 ? <span>&nbsp;</span> : ""}</Box> : ""}
            </Grid>

            <Grid container spacing={0} direction="row" alignItems="center" justifyContent="center">
            {infinityOutfit < 1 && lawOutfit >= 1 ? <Box border={1} sx={{color: "white"}}><img src={lawHead} alt="Law Hat" height="32px"></img></Box> : ""}
            {infinityOutfit < 2 && lawOutfit >= 2 ? <Box border={1} sx={{color: "white"}}><img src={lawTop} alt="Law Top" height="32px" width="32px"></img></Box> : ""}
            {infinityOutfit < 3 && lawOutfit >= 3 ? <Box border={1} sx={{color: "white"}}><img src={lawBottom} alt="Law Bottom" height="32px" width="24px"></img></Box> : ""}
            {infinityOutfit < 4 && lawOutfit >= 4 ? <Box border={1} sx={{color: "white"}}><img src={lawHands} alt="Law Hands" height="32px" width="32px"></img></Box> : ""}
            {infinityOutfit < 5 && lawOutfit === 5 ? <Box border={1} sx={{color: "white"}}><img src={lawBoots} alt="Law Boots" height="32px" width="32px"></img></Box> : ""}
            {infinityOutfit < 5 && lawOutfit === 5 ? <React.Fragment>
              <Box>
              &nbsp;
              </Box>
              <Tooltip disableInteractive arrow title={
                <React.Fragment>
                  <Typography color="blue" sx={{fontWeight: "bold"}}>Law Ethereal Set</Typography>
                  <ul>
                    <li><Typography><font color="white">5% chance to double law runes crafted, giving twice as much experience.</font></Typography></li>
                    <li><Typography><font color="white">Stores an additional 2 essence.</font></Typography></li>
                    <li><Typography><font color="white">Unlocks the <font color="blue">Law Staff</font> in the Upgrades shop.</font></Typography></li>
                    <li><Typography><font color="white">When crafting runes (excl. Law), you receive law runes equal to 10% of the runes crafted.</font></Typography></li>
                  </ul>
                </React.Fragment>
              } placement="right">
                <Box border={1} sx={{color: "red"}}>+Law Ethereal Set Bonus!</Box>
              </Tooltip>
            </React.Fragment> : ""}
            </Grid>

            <Grid container spacing={0} direction="row" alignItems="center" justifyContent="center">
            {infinityOutfit < 1 && bloodOutfit >= 1 ? <Box border={1} sx={{color: "white"}}><img src={bloodHead} alt="Blood Hat" height="32px"></img></Box> : ""}
            {infinityOutfit < 2 && bloodOutfit >= 2 ? <Box border={1} sx={{color: "white"}}><img src={bloodTop} alt="Blood Top" height="32px" width="32px"></img></Box> : ""}
            {infinityOutfit < 3 && bloodOutfit >= 3 ? <Box border={1} sx={{color: "white"}}><img src={bloodBottom} alt="Blood Bottom" height="32px" width="24px"></img></Box> : ""}
            {infinityOutfit < 4 && bloodOutfit >= 4 ? <Box border={1} sx={{color: "white"}}><img src={bloodHands} alt="Blood Hands" height="32px" width="32px"></img></Box> : ""}
            {infinityOutfit < 5 && bloodOutfit === 5 ? <Box border={1} sx={{color: "white"}}><img src={bloodBoots} alt="Blood Boots" height="32px" width="32px"></img></Box> : ""}
            {infinityOutfit < 5 && bloodOutfit === 5 ? <React.Fragment>
              <Box>
              &nbsp;
              </Box>
              <Tooltip disableInteractive arrow title={
                <React.Fragment>
                  <Typography color="red" sx={{fontWeight: "bold"}}>Blood Ethereal Set</Typography>
                  <ul>
                    <li><Typography><font color="white">5% chance to double blood runes crafted, giving twice as much experience.</font></Typography></li>
                    <li><Typography><font color="white">Stores an additional 2 essence.</font></Typography></li>
                    <li><Typography><font color="white">Unlocks the <font color="red">Blood Staff</font> in the Upgrades shop.</font></Typography></li>
                    <li><Typography><font color="white">When crafting runes (excl. Blood), you receive blood runes equal to 10% of the runes crafted.</font></Typography></li>
                  </ul>
                </React.Fragment>
              } placement="right">
                <Box border={1} sx={{color: "red"}}>+Blood Ethereal Set Bonus!</Box>
              </Tooltip>
            </React.Fragment> : ""}
            </Grid>

            <Grid container spacing={0} direction="row" alignItems="center" justifyContent="center">
            {infinityOutfit < 1 && wrathOutfit >= 1 ? <Box border={1} sx={{color: "white"}}><img src={wrathHead} alt="Wrath Hat" height="32px"></img></Box> : ""}
            {infinityOutfit < 2 && wrathOutfit >= 2 ? <Box border={1} sx={{color: "white"}}><img src={wrathTop} alt="Wrath Top" height="32px" width="32px"></img></Box> : ""}
            {infinityOutfit < 3 && wrathOutfit >= 3 ? <Box border={1} sx={{color: "white"}}><img src={wrathBottom} alt="Wrath Bottom" height="32px" width="24px"></img></Box> : ""}
            {infinityOutfit < 4 && wrathOutfit >= 4 ? <Box border={1} sx={{color: "white"}}><img src={wrathHands} alt="Wrath Hands" height="32px" width="32px"></img></Box> : ""}
            {infinityOutfit < 5 && wrathOutfit === 5 ? <Box border={1} sx={{color: "white"}}><img src={wrathBoots} alt="Wrath Boots" height="32px" width="32px"></img></Box> : ""}
            {infinityOutfit < 5 && wrathOutfit === 5 ? <React.Fragment>
              <Box>
              &nbsp;
              </Box>
              <Tooltip disableInteractive arrow title={
                <React.Fragment>
                  <Typography color="black" sx={{fontWeight: "bold"}}>Wrath Ethereal Set</Typography>
                  <ul>
                    <li><Typography><font color="white">5% chance to double wrath runes crafted, giving twice as much experience.</font></Typography></li>
                    <li><Typography><font color="white">Stores an additional 2 essence.</font></Typography></li>
                    <li><Typography><font color="white">Unlocks the <font color="black">Wrath Staff</font> in the Upgrades shop.</font></Typography></li>
                    <li><Typography><font color="white">When crafting runes (excl. Wrath), you receive wrath runes equal to 10% of the runes crafted.</font></Typography></li>
                  </ul>
                </React.Fragment>
              } placement="right">
                <Box border={1} sx={{color: "red"}}>+Wrath Ethereal Set Bonus!</Box>
              </Tooltip>
            </React.Fragment> : ""}
            </Grid>

            <Grid container spacing={0} direction="row" alignItems="center" justifyContent="center">
            {infinityOutfit >= 1 ? <Box border={1} sx={{color: "white"}}><img src={infinityHead} alt="Infinity Hat" height="32px"></img></Box> : ""}
            {infinityOutfit >= 2 ? <Box border={1} sx={{color: "white"}}><img src={infinityTop} alt="Infinity Top" height="32px" width="32px"></img></Box> : ""}
            {infinityOutfit >= 3 ? <Box border={1} sx={{color: "white"}}><img src={infinityBottom} alt="Infinity Bottom" height="32px" width="24px"></img></Box> : ""}
            {infinityOutfit >= 4 ? <Box border={1} sx={{color: "white"}}><img src={infinityHands} alt="Infinity Hands" height="32px" width="32px"></img></Box> : ""}
            {infinityOutfit === 5 ? <Box border={1} sx={{color: "white"}}><img src={infinityBoots} alt="Infinity Boots" height="32px" width="32px"></img></Box> : ""}
            {infinityOutfit === 5 ? <React.Fragment>
              <Box>
              &nbsp;
              </Box>
              <Tooltip disableInteractive arrow title={
                <React.Fragment>
                  <Typography color="purple" sx={{fontWeight: "bold"}}>Infinity Ethereal Set</Typography>
                  <ul>
                    <li><Typography><font color="white">7% chance to double law, blood, and wrath runes crafted, giving twice as much experience.</font></Typography></li>
                    <li><Typography><font color="white">5% chance to keep runes in rune pouches when crafting.</font></Typography></li>
                    <li><Typography><font color="white">Every 5 minutes, generate 5000 law, blood, or wrath runes of your choice.</font></Typography></li>
                    <li><Typography><font color="white">Battlestaff drops are rolled twice.</font></Typography></li>
                    <li><Typography><font color="white">Stores an additional 12 essence.</font></Typography></li>
                    <li><Typography><font color="white">Unlocks the <font color="blue">Law</font>, <font color="red">Blood</font> and <font color="black">Wrath Staves</font> in the Upgrades shop.</font></Typography></li>
                    <li><Typography><font color="white">When crafting runes (excl. Law, Blood, Wrath), you receive law, blood, and wrath runes equal to 10% of the runes crafted.</font></Typography></li>
                  </ul>
                </React.Fragment>
              } placement="right">
                <Box border={1} sx={{color: "red"}}>+Infinity Ethereal Set Bonus!</Box>
              </Tooltip>

              <Box>
              &nbsp;
              </Box>

              <Box>
                <Button sx={{backgroundColor: "black", color: timer === 0 ? "gold" : "red"}} onClick={handleClickOpen} disabled={timer === 0 ? false : true}>
                  Generate Runes <br />
                  {timer > 0 ? 
                  "Cooldown: " + Math.floor(timer/60) + ":" + (timer % 60 <= 9 ? "0" + (timer % 60) : (timer % 60))
                  :
                  ""}
                </Button>
                <Dialog open={open} onClose={handleClose}>
                  <DialogTitle>
                    Select Rune
                  </DialogTitle>
                  <DialogContent>
                    <DialogContentText color={"white"}>
                      Generate 5000 of what rune?
                    </DialogContentText>
                  </DialogContent>
                  <DialogActions>
                    <Button sx={{color: "blue"}} onClick={() => {
                      handleClose()
                      setLaw((v) => v + 5000);
                      setTimer(300);
                    }}>Law&nbsp;<img src={lawRune} alt="Law Rune"></img></Button>
                    <Button sx={{color: "red"}} onClick={() => {
                      handleClose()
                      setBlood((v) => v + 5000);
                      setTimer(300);
                    }}>Blood&nbsp;<img src={bloodRune} alt="Blood Rune"></img></Button>
                    <Button sx={{color: "black"}} onClick={() => {
                      handleClose()
                      setWrath((v) => v + 5000);
                      setTimer(300);
                    }}>Wrath&nbsp;<img src={wrathRune} alt="Wrath Rune"></img></Button>
                  </DialogActions>
                </Dialog>
              </Box>
            </React.Fragment> : ""}
            </Grid>
        </Box>
        </ThemeProvider>
    )
}