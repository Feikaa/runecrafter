import { Box } from "@mui/material";
import "../styles/ClickSection.scss";
import Item, { ITEM_ICONS } from "../class/Item.jsx";
import { useRef, useState } from 'react';
import runeEssence from "../icons/rune_essence_detail.png";
import daeyaltEssence from "../icons/daeyalt_essence_click.png";
import darkEssence from "../icons/dark_essence_click.png";
import clickAudio from "../audio/click.mp3";
import useInterval from "react-useinterval";
import { playSound, preloadSound } from "../sound";
import { lowerEssence } from "../util";

preloadSound(clickAudio);

const EXTRA_LIST = [3, 9, 18, 30, 40];
const RUNES = ["air", "earth", "water", "fire", "astral", "law", "blood", "wrath"];
const ESSENCE_IMAGES = {
    rune_essence: runeEssence,
    daeyalt_essence: daeyaltEssence,
    dark_essence: darkEssence,
};

export default function ClickSection(props) {

    const {
        mute, inventory, setInventory, autoclick, smashing, pouch, extra, setExtra,
        primordial, pegasian, bonus, bloodOutfit, lawOutfit, wrathOutfit, infinityOutfit, essenceType, setPouchType, recordStats,
    } = props;

    const setters = {
        air: props.setAir, earth: props.setEarth, water: props.setWater, fire: props.setFire,
        astral: props.setAstral, law: props.setLaw, blood: props.setBlood, wrath: props.setWrath,
    };

    const [shake, setShake] = useState(false);
    // Floating "+1 essence" popups from manual clicks.
    const [pops, setPops] = useState([]);
    const popId = useRef(0);

    const etherealSets = [lawOutfit, bloodOutfit, wrathOutfit].filter(a => a === 5).length;
    const capacity = (pouch ? EXTRA_LIST[pouch - 1] : 0) + etherealSets * 2 + (infinityOutfit === 5 ? 6 : 0);

    function craftRandomRune() {
        const rune = RUNES[Math.floor(Math.random() * RUNES.length)];
        const amount = Math.floor(bonus);
        if (amount > 0) setters[rune]((v) => v + amount);
    }

    function playClick() {
        if (!mute) playSound(clickAudio, 0.1);
    }

    // Returns how much essence was mined.
    function doClick() {
        // Pegasian crystal: each mine also crafts a random rune.
        if (pegasian && (inventory.length < 28 || extra < capacity)) {
            craftRandomRune();
        }
        // Primordial crystal: mines 2 essence at a time.
        const perClick = primordial ? 2 : 1;
        if (inventory.length < 28) {
            playClick();
            setShake(true);
            const add = Math.min(perClick, 28 - inventory.length);
            setInventory((inv) => {
                const add = Math.min(perClick, 28 - inv.length);
                const items = [...inv];
                for (let i = 0; i < add; i++) {
                    items.push(<Item key={items.length} item={essenceType} />);
                }
                return items;
            });
            if (add > 0 && recordStats) recordStats({ essence: { [essenceType]: add } });
            return add;
        } else if (extra < capacity) {
            playClick();
            setShake(true);
            setExtra((e) => Math.min(capacity, e + perClick));
            setPouchType((t) => lowerEssence(t, essenceType));
            const added = Math.min(perClick, capacity - extra);
            if (added > 0 && recordStats) recordStats({ essence: { [essenceType]: added } });
            return added;
        }
        return 0;
    }

    const essenceRef = useRef(null);

    // Shows a floating "+N essence" at (x, y), relative to the click area.
    function addPop(n, x, y) {
        const id = ++popId.current;
        setPops((p) => [...p.slice(-14), { id, n, x, y }]);
    }

    useInterval(() => {
        if (autoclick) {
            const mined = doClick();
            // Auto-mined essence pops up at a random spot on the rock.
            const img = essenceRef.current;
            if (mined > 0 && img) {
                const rect = img.getBoundingClientRect();
                const area = img.parentElement.getBoundingClientRect();
                const x = rect.left - area.left + rect.width * (0.25 + Math.random() * 0.5);
                const y = rect.top - area.top + rect.height * (0.25 + Math.random() * 0.5);
                addPop(mined, x, y);
            }
        };
    }, (smashing > 0) ? (1000 / (10 * smashing)) : (autoclick ? 1000 / autoclick : null));

    const full = inventory.length >= 28 && extra >= capacity;

    return (
        <Box className="click-area">
            <img
                ref={essenceRef}
                draggable="false"
                src={ESSENCE_IMAGES[essenceType] || runeEssence}
                alt="Click to mine essence"
                className={"essence" + (shake ? " shake" : "") + (full ? " full" : "")}
                onClick={(e) => {
                    const mined = doClick();
                    if (mined > 0) {
                        const rect = e.currentTarget.parentElement.getBoundingClientRect();
                        addPop(mined, e.clientX - rect.left, e.clientY - rect.top);
                    }
                }}
                onAnimationEnd={() => { setShake(false) }}
            ></img>
            {pops.map((p) => (
                <span key={p.id} className="click-pop" style={{ left: p.x, top: p.y }}
                    onAnimationEnd={() => setPops((all) => all.filter((x) => x.id !== p.id))}>
                    +{p.n}<img src={ITEM_ICONS[essenceType]} alt=""></img>
                </span>
            ))}
            <div className="click-hint">
                {full ? "Inventory full - craft some runes!" : "Click the essence to mine it"}
            </div>
        </Box>
    )
}
