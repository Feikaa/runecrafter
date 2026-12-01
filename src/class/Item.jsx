import React from "react";
import runeEssence from "../icons/rune_essence.png";
import daeyaltShard from "../icons/daeyalt_shard.png";
import darkShard from "../icons/dark_shard.png";

export const ITEM_ICONS = {
    rune_essence: runeEssence,
    daeyalt_essence: daeyaltShard,
    dark_essence: darkShard,
};

export default function Item(props) {

    return (
        <img src={ITEM_ICONS[props.item] || runeEssence} alt="Rune essence" width="48px" height="48px"></img>
    )
}
