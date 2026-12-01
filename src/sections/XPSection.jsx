import { Box, Tooltip, Typography } from "@mui/material";
import "../styles/XPSection.scss";
import React from "react";
import { formatNumber } from "../util";

// Same table RunecraftSection uses to decide levels.
const LVLS = [0, 0, 83, 174, 276, 388, 512, 650, 801, 969, 1154, 1358, 1584, 1833, 2107, 2411, 2746, 3115, 3523, 3973, 4470, 5018, 5624, 6291, 7028, 7842,
    8740, 9730, 10824, 12031, 13363, 14833, 16456, 18247, 20224, 22406, 24815, 27473, 30408, 33648, 37224, 41171, 45529, 50339, 55649, 61512, 67983, 75127, 83014, 91721, 101333,
    111945, 123660, 136594, 150872, 166636, 184040, 203254, 224466, 247886, 273742, 302288, 333804, 368599, 407015, 449428, 496254, 547953, 605032, 668051, 737627, 814445, 899257, 992895, 1096278, 1210421,
    1336443, 1475581, 1629200, 1798808, 1986068, 2192818, 2421087, 2673114, 2951373, 3258594, 3597792, 3972294, 4385776, 4842295, 5346332, 5902831, 6517253, 7195629, 7944614, 8771558, 9684577, 10692629, 11805606, 13034431];

export default function XPSection(props) {

    const { progress, lvl, prestige, pBoost, totalxp, runecraftCape } = props;
    const maxed = lvl >= 99;
    const nextxp = maxed ? null : LVLS[lvl + 1];

    return (
        <Box className="xp-section">
            <div className="xp-header">
                <span className="xp-level">
                    Runecraft level {lvl}{runecraftCape === 1 ? <span className="gold"> (+1)</span> : ""}
                </span>
                {prestige >= 1 ?
                    <span className="xp-prestige">
                        <span className="gold">Prestige {prestige}</span> <span className="orange">(+{pBoost}% XP & Runes)</span>
                    </span> : ""}
            </div>
            <Tooltip disableInteractive arrow followCursor title={
                <Typography>
                    Runecraft XP: {formatNumber(totalxp)}
                    <br></br>
                    {maxed ? "Max level reached!" : <React.Fragment>
                        Next level at: {formatNumber(nextxp)}
                        <br></br>
                        Remaining XP: {formatNumber(nextxp - totalxp)}
                    </React.Fragment>}
                </Typography>
            }>
                <div className="xp-bar">
                    <div className="xp-bar-fill" style={{ width: `${progress}%` }}></div>
                    <div className="xp-bar-label">{progress}%</div>
                </div>
            </Tooltip>
        </Box>
    )
}
