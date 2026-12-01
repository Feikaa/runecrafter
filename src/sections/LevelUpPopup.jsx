import React, { useEffect } from "react";
import runecraftIcon from "../icons/normal_mode.png";
import "../styles/LevelUpPopup.scss";

const SPARKS = 14;

// OSRS chatbox-style "level up" message. `levelUp` is { lvl, id } or null.
export default function LevelUpPopup({ levelUp, onClose }) {

    useEffect(() => {
        if (!levelUp) return;
        const t = setTimeout(onClose, 4500);
        return () => clearTimeout(t);
    }, [levelUp, onClose]);

    if (!levelUp) return null;
    const maxed = levelUp.lvl >= 99;

    return (
        <div key={levelUp.id} className={"levelup" + (maxed ? " maxed" : "")} onClick={onClose} role="status">
            <div className="levelup-fireworks" aria-hidden="true">
                {Array.from({ length: SPARKS }, (_, i) => (
                    <span key={i} className="spark" style={{ "--angle": `${(360 / SPARKS) * i}deg`, "--delay": `${(i % 3) * 0.08}s` }}></span>
                ))}
            </div>
            <img className="levelup-icon" src={runecraftIcon} alt="Runecraft"></img>
            <div className="levelup-text">
                <div className="levelup-title">
                    {maxed ? "Congratulations, you've reached the highest possible Runecraft level!" : "Congratulations, you just advanced a Runecraft level."}
                </div>
                <div className="levelup-body">Your Runecraft level is now {levelUp.lvl}.</div>
                <div className="levelup-continue">Click here to continue</div>
            </div>
        </div>
    );
}
