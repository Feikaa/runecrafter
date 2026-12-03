// Game log: a list of timestamped events (run start, purchases, level ups,
// click speed...) saved per mode in localStorage. Any component can call
// logEvent(); the Log window reads it through useGameLog().
import { useSyncExternalStore } from "react";

const MAX_ENTRIES = 300;
const CLICK_REPORT_MS = 60 * 1000;   // log a click-speed summary every minute
const RECENT_WINDOW_MS = 5 * 1000;   // "current" clicks per second window

let suffix = "";
let entries = [];
let nextId = 1;
let started = false;
const listeners = new Set();

// Click tracking (in memory, this session only). Click speed is measured from
// the time between clicks; a pause longer than MAX_GAP_MS doesn't count.
const MAX_GAP_MS = 2000;
const clicks = {
    session: 0,          // manual clicks since the page loaded
    last: 0,             // time of the previous click
    activeMs: 0,         // time spent clicking (sum of short gaps)
    activeClicks: 0,     // clicks that followed a short gap
    minute: 0,           // same three, since the last summary
    minuteMs: 0,
    minuteClicks: 0,
    recent: [],          // timestamps from the last few seconds
    best: 0,             // best 5-second speed this session
};

function persist() {
    try {
        localStorage.setItem("gamelog" + suffix, JSON.stringify(entries));
    } catch (e) { /* storage full: keep the log in memory */ }
}

function emit() {
    entries = entries.slice(); // new reference so subscribers re-render
    listeners.forEach((fn) => fn());
}

export function logEvent(type, text) {
    entries.push({ id: nextId++, t: Date.now(), type, text });
    if (entries.length > MAX_ENTRIES) entries = entries.slice(-MAX_ENTRIES);
    persist();
    emit();
}

// Marks the start of a new run (new save, or after prestiging).
export function startRun(text) {
    localStorage.setItem("runstart" + suffix, String(Date.now()));
    logEvent("run", text);
}

export function getRunStart() {
    const v = Number(localStorage.getItem("runstart" + suffix));
    return v > 0 ? v : null;
}

export function clearLog() {
    entries = [];
    persist();
    emit();
}

// Called once on load (from App) with the save suffix for the current mode.
export function initLog(saveSuffix, info) {
    if (started) return;
    started = true;
    suffix = saveSuffix;
    try {
        const saved = JSON.parse(localStorage.getItem("gamelog" + suffix));
        entries = Array.isArray(saved) ? saved : [];
    } catch (e) {
        entries = [];
    }
    nextId = entries.reduce((m, e) => Math.max(m, e.id || 0), 0) + 1;

    if (entries.length === 0 || !getRunStart()) {
        startRun("New run started.");
    }
    logEvent("session", info ? `Session started (${info}).` : "Session started.");

    setInterval(reportClicks, CLICK_REPORT_MS);
}

const rate = (n, ms) => (ms > 0 ? n / (ms / 1000) : 0);

function reportClicks() {
    if (clicks.minute === 0) return;
    const speed = rate(clicks.minuteClicks, clicks.minuteMs);
    logEvent("clicks", `${clicks.minute} clicks in the last minute: ${speed.toFixed(1)} clicks/s while clicking (${Math.round(clicks.minuteMs / 1000)}s spent clicking).`);
    clicks.minute = 0;
    clicks.minuteMs = 0;
    clicks.minuteClicks = 0;
}

// Speed over the last few seconds, or 0 once you've stopped clicking.
function recentRate(now) {
    const r = clicks.recent.filter((t) => t >= now - RECENT_WINDOW_MS);
    if (r.length < 2 || now - r[r.length - 1] > MAX_GAP_MS) return 0;
    return rate(r.length - 1, r[r.length - 1] - r[0]);
}

// Called on every manual click of the essence.
export function recordClick() {
    const now = Date.now();
    const gap = now - clicks.last;
    clicks.session++;
    clicks.minute++;
    if (clicks.last && gap <= MAX_GAP_MS) {
        clicks.activeMs += gap;
        clicks.activeClicks++;
        clicks.minuteMs += gap;
        clicks.minuteClicks++;
    }
    clicks.last = now;
    clicks.recent.push(now);
    while (clicks.recent.length && clicks.recent[0] < now - RECENT_WINDOW_MS) clicks.recent.shift();
    // Only count a "best" once there are enough clicks to be meaningful.
    if (clicks.recent.length >= 5) clicks.best = Math.max(clicks.best, recentRate(now));
}

export function getClickStats() {
    return {
        session: clicks.session,
        average: rate(clicks.activeClicks, clicks.activeMs),
        current: recentRate(Date.now()),
        best: clicks.best,
    };
}

function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}

export function useGameLog() {
    return useSyncExternalStore(subscribe, () => entries);
}

// Turns a shop button into "Item name (cost)" for the log. Shop buttons start
// with the item name as text, followed by cost boxes (an icon + amount each).
export function describeShopButton(button) {
    const name = Array.from(button.childNodes)
        .filter((n) => n.nodeType === Node.TEXT_NODE)
        .map((n) => n.textContent)
        .join("")
        .replace(/ /g, " ")
        .replace(/\s+/g, " ")
        .trim();
    const costs = Array.from(button.querySelectorAll(".MuiBox-root"))
        .map((box) => {
            const img = box.querySelector("img");
            const label = img ? img.alt.replace(/\s*amount\s*$/i, "").trim() : "";
            const amount = Number(box.textContent.replace(/[^\d]/g, ""));
            let what = label.toLowerCase();
            if (amount !== 1 && /(rune|stone)$/.test(what)) what += "s";
            return amount ? `${amount.toLocaleString()} ${what}` : "";
        })
        .filter(Boolean);
    if (!name) return null;
    return costs.length ? `${name} for ${costs.join(", ")}` : name;
}

// onClickCapture handler for a shop body: logs every enabled item button that
// gets clicked. Buttons with data-nolog (e.g. Prestige, which has its own entry)
// and buttons in dialogs opened from the shop (portals) are skipped.
export function shopClickLogger(e) {
    const button = e.target.closest && e.target.closest("button");
    if (!button || button.disabled || !e.currentTarget.contains(button)) return;
    if (button.hasAttribute("data-nolog")) return;
    const what = describeShopButton(button);
    if (what) logEvent("purchase", `Bought ${what}.`);
}
