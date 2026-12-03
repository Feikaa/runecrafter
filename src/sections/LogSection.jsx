import React, { useState } from "react";
import { Button, Dialog, IconButton, Tooltip } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import HistoryIcon from "@mui/icons-material/History";
import useInterval from "react-useinterval";
import { useGameLog, getClickStats, getRunStart, clearLog } from "../logger";
import "../styles/Shop.scss";
import "../styles/Log.scss";

const TYPE_LABELS = {
    run: "Run",
    session: "Session",
    purchase: "Bought",
    prestige: "Prestige",
    level: "Level",
    drop: "Drop",
    clicks: "Clicks",
};

const FILTERS = [
    { key: "all", label: "All" },
    { key: "purchase", label: "Upgrades" },
    { key: "clicks", label: "Clicks" },
    { key: "progress", label: "Progress", types: ["run", "session", "prestige", "level", "drop"] },
];

function formatTime(t) {
    const d = new Date(t);
    const sameDay = d.toDateString() === new Date().toDateString();
    const time = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    return sameDay ? time : d.toLocaleDateString([], { month: "short", day: "numeric" }) + " " + time;
}

function formatDuration(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    if (d > 0) return `${d}d ${h}h ${m}m`;
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m ${s % 60}s`;
}

// "Log" button in the top bar, opening a window with the game log.
export default function LogSection() {
    const entries = useGameLog();
    const [open, setOpen] = useState(false);
    const [filter, setFilter] = useState("all");
    const [, setTick] = useState(0);

    // Keep the click speed and run time live while the window is open.
    useInterval(() => setTick((t) => t + 1), open ? 1000 : null);

    const clicks = getClickStats();
    const runStart = getRunStart();
    const f = FILTERS.find((x) => x.key === filter);
    const shown = entries
        .filter((e) => filter === "all" || (f.types ? f.types.includes(e.type) : e.type === filter))
        .slice()
        .reverse();

    return (
        <React.Fragment>
            <Tooltip disableInteractive title="Game log: run start, upgrades bought, level ups and click speed">
                <Button className="osrs-button header-button" startIcon={<HistoryIcon />} onClick={() => setOpen(true)}>Log</Button>
            </Tooltip>
            <Dialog open={open} onClose={() => setOpen(false)} maxWidth={false} PaperProps={{ className: "osrs-shop log-window" }}>
                <div className="shop-titlebar">
                    <span className="shop-title">Game Log</span>
                    <IconButton className="shop-close" onClick={() => setOpen(false)} aria-label="Close log" size="small"><CloseIcon fontSize="small" /></IconButton>
                </div>
                <div className="log-summary">
                    <div><span>Run time</span><b>{runStart ? formatDuration(Date.now() - runStart) : "-"}</b></div>
                    <div><span>Clicks this session</span><b>{clicks.session.toLocaleString()}</b></div>
                    <Tooltip disableInteractive title="Clicks per second, counting only the seconds you were clicking">
                        <div><span>Average clicks/s</span><b>{clicks.average.toFixed(1)}</b></div>
                    </Tooltip>
                    <Tooltip disableInteractive title="Over the last 5 seconds (0 once you stop clicking)">
                        <div><span>Current clicks/s</span><b>{clicks.current.toFixed(1)}</b></div>
                    </Tooltip>
                    <Tooltip disableInteractive title="Best 5-second average this session">
                        <div><span>Best clicks/s</span><b>{clicks.best.toFixed(1)}</b></div>
                    </Tooltip>
                </div>
                <div className="log-filters">
                    {FILTERS.map((x) => (
                        <button key={x.key} className={"log-filter" + (filter === x.key ? " active" : "")} onClick={() => setFilter(x.key)}>{x.label}</button>
                    ))}
                </div>
                <div className="log-list">
                    {shown.length === 0 ? <div className="log-empty">Nothing logged yet.</div> :
                        shown.map((e) => (
                            <div key={e.id} className={"log-entry log-" + e.type}>
                                <span className="log-time">{formatTime(e.t)}</span>
                                <span className="log-type">{TYPE_LABELS[e.type] || e.type}</span>
                                <span className="log-text">{e.text}</span>
                            </div>
                        ))}
                </div>
                <div className="shop-footer log-footer">
                    <span>Keeps the last 300 events. Click speed is logged every minute you click.</span>
                    <button className="log-filter" onClick={() => { if (window.confirm("Clear the game log?")) clearLog(); }}>Clear</button>
                </div>
            </Dialog>
        </React.Fragment>
    );
}
