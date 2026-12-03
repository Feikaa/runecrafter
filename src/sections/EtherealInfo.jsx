import React from "react";
import { Typography } from "@mui/material";

// What each ethereal outfit does once all 5 pieces are worn.
// Keep in sync with the crafting logic in RunecraftSection / ClickSection.
export const ETHEREAL_SETS = {
    law: {
        name: "Law Ethereal Outfit",
        color: "#6d8cff",
        bonuses: [
            "5% chance to craft double law runes (and double XP).",
            "Your pouches hold 2 more essence.",
            "Unlocks the Law Staff in the Upgrades shop.",
            "Crafting any other rune also gives you law runes equal to 10% of the runes crafted.",
        ],
    },
    blood: {
        name: "Blood Ethereal Outfit",
        color: "#ff5a4d",
        bonuses: [
            "5% chance to craft double blood runes (and double XP).",
            "Your pouches hold 2 more essence.",
            "Unlocks the Blood Staff in the Upgrades shop.",
            "Crafting any other rune also gives you blood runes equal to 10% of the runes crafted.",
        ],
    },
    wrath: {
        name: "Wrath Ethereal Outfit",
        color: "#c9a0ff",
        bonuses: [
            "5% chance to craft double wrath runes (and double XP).",
            "Your pouches hold 2 more essence.",
            "Unlocks the Wrath Staff in the Upgrades shop.",
            "Crafting any other rune also gives you wrath runes equal to 10% of the runes crafted.",
        ],
    },
    infinity: {
        name: "Infinity Ethereal Outfit",
        color: "#ffd700",
        intro: "Made by combining one piece of each ethereal outfit. Adds to the bonuses of the three sets:",
        bonuses: [
            "7% chance to craft double law, blood and wrath runes (and double XP).",
            "5% chance to keep the essence in your pouches when crafting by hand.",
            "Every 5 minutes, generate 5,000 law, blood or wrath runes of your choice.",
            "Battlestaff drops are rolled twice.",
            "Your pouches hold 6 more essence (12 more in total with the three sets).",
        ],
    },
};

const PIECES = ["head", "top", "bottom", "gloves", "boots"];

// Tooltip content for an ethereal outfit piece in the shop.
// `owned` is how many pieces of the set you already have (0-4).
export default function EtherealInfo({ set, owned }) {
    const info = ETHEREAL_SETS[set];
    return (
        <div className="ethereal-info">
            <Typography sx={{ color: info.color, fontWeight: "bold" }}>
                {info.name}: {PIECES[owned]} ({owned + 1}/5)
            </Typography>
            <Typography variant="body2" sx={{ color: "#c8b99a", mb: 0.5 }}>
                {info.intro || "Wear all 5 pieces for the set bonus:"}
            </Typography>
            <ul style={{ margin: 0, paddingLeft: "18px" }}>
                {info.bonuses.map((b) => (
                    <li key={b}><Typography variant="body2">{b}</Typography></li>
                ))}
            </ul>
        </div>
    );
}
