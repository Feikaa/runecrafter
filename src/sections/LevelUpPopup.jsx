import React, { useEffect } from "react";
import runecraftIcon from "../icons/normal_mode.png";
import "../styles/LevelUpPopup.scss";

const SPARKS = 14;
const DURATION_MS = 4500;

// OSRS chatbox-style message box. Shown while `notice` is set ({ id, ... }),
// closes itself after a few seconds or when clicked.
export function ChatboxNotice({ notice, onClose, icon, iconAlt, title, body, fireworks = false, className = "" }) {

    useEffect(() => {
        if (!notice) return;
        const t = setTimeout(onClose, DURATION_MS);
        return () => clearTimeout(t);
    }, [notice, onClose]);

    if (!notice) return null;

    return (
        <div key={notice.id} className={"levelup " + className} onClick={onClose} role="status">
            {fireworks ?
                <div className="levelup-fireworks" aria-hidden="true">
                    {Array.from({ length: SPARKS }, (_, i) => (
                        <span key={i} className="spark" style={{ "--angle": `${(360 / SPARKS) * i}deg`, "--delay": `${(i % 3) * 0.08}s` }}></span>
                    ))}
                </div> : ""}
            <img className="levelup-icon" src={icon} alt={iconAlt}></img>
            <div className="levelup-text">
                <div className="levelup-title">{title}</div>
                <div className="levelup-body">{body}</div>
                <div className="levelup-continue">Click here to continue</div>
            </div>
        </div>
    );
}

// Level-up message. `levelUp` is { lvl, id } or null.
export default function LevelUpPopup({ levelUp, onClose }) {
    const maxed = levelUp && levelUp.lvl >= 99;
    return (
        <ChatboxNotice
            notice={levelUp}
            onClose={onClose}
            icon={runecraftIcon}
            iconAlt="Runecraft"
            fireworks
            className={maxed ? "maxed" : ""}
            title={maxed ? "Congratulations, you've reached the highest possible Runecraft level!" : "Congratulations, you just advanced a Runecraft level."}
            body={levelUp ? `Your Runecraft level is now ${levelUp.lvl}.` : ""}
        />
    );
}
