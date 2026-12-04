# Runecrafter Game Guide

Everything about how Runecrafter works: the basic loop, every shop, prestige and how stones are calculated, and the systems borrowed from Old School RuneScape's Guardians of the Rift.

Numbers in this guide match the game's code. Where a number lives in one place (like the Rift Shop prices), the file is named so it's easy to check.

---

## Contents

1. [The basic loop](#the-basic-loop)
2. [Altars and runes](#altars-and-runes)
3. [Essence types](#essence-types)
4. [The Upgrades shop](#the-upgrades-shop)
5. [Battlestaves and staves](#battlestaves-and-staves)
6. [The Scar and runic extracts](#the-scar-and-runic-extracts)
7. [Prestige](#prestige)
8. [How guardian stones are calculated](#how-guardian-stones-are-calculated)
9. [The Rift Shop](#the-rift-shop)
10. [The Abyssal Lantern](#the-abyssal-lantern)
11. [How bonuses stack](#how-bonuses-stack)
12. [Game modes](#game-modes)
13. [Inventory, stats and the game log](#inventory-stats-and-the-game-log)
14. [Saving](#saving)

---

## The basic loop

1. **Mine essence.** Click the essence rock. Each click puts one essence in your inventory, which holds 28. Pouches hold extra.
2. **Craft runes.** Click an altar to turn everything in your inventory and pouches into runes of that type. You get runes and Runecraft XP.
3. **Buy upgrades.** Spend runes in the Upgrades shop to mine faster, carry more and craft more.
4. **Level up.** XP raises your Runecraft level, which unlocks higher altars. Higher altars give more XP per essence.
5. **Prestige.** At level 99, you can reset your run for guardian stones and a permanent boost, then spend the stones in the Rift Shop.

---

## Altars and runes

| Rune | Level | XP per essence | Kind |
|---|---|---|---|
| Air | 1 | 5 | Elemental |
| Earth | 9 | 8 | Elemental |
| Water | 14 | 10 | Elemental |
| Fire | 27 | 12 | Elemental |
| Cosmic | 33 | 14 | Catalytic |
| Astral | 40 | 15 | Catalytic |
| Law | 54 | 19 | Catalytic |
| Blood | 77 | 24 | Catalytic |
| Wrath | 95 | 30 | Catalytic |

- **Elemental runes** (air, earth, water, fire) and **catalytic runes** (cosmic, astral, law, blood, wrath) matter for prestige. XP from each kind earns a different kind of stone.
- **Combination runes** (dust, mist, mud, smoke, steam, lava) unlock with the Binding Necklace in the Rift Shop. One essence makes both of its elemental runes and gives their combined XP. They count as elemental.
- **The Ourania Altar** (an Upgrades purchase) gives 70% extra XP per essence, but every rune it makes is random. Higher levels roll better runes.

---

## Essence types

| Essence | XP | How to get it |
|---|---|---|
| Rune essence | 1× | Default |
| Daeyalt essence | 1.5× | Upgrades shop |
| Dark essence | 2× | Upgrades shop |
| Tainted essence | none (not craftable) | Scar Access, see [The Scar](#the-scar-and-runic-extracts) |

- **Switching:** once you own more than one type, an essence picker appears. Switching never empties your inventory, because each slot remembers its own essence type.
- **Mixed inventories:** a craft gives the average XP bonus of everything in it.
- **Pouches:** essence in your pouches counts as the lowest type you put in them, so switching types can't upgrade pouch essence.

---

## The Upgrades shop

Everything here is bought with runes and **resets when you prestige**.

| Upgrade | What it does |
|---|---|
| **Essence Miner** (8 levels) | Mines essence for you automatically, faster with each level. |
| **Rune pouches** (5) | Extra essence storage: 3, 9, 18, 30, then 40 total. |
| **Talisman upgrades** (per rune) | +10% runes of that rune per level. Air goes up to +70%; higher runes have fewer levels. |
| **Auto altar** | Crafts automatically when your inventory and pouches are full. Each level unlocks the next rune to choose from. |
| **Elemental gloves** (air, earth, water, fire) | Double XP for that rune for the next 1,000 essence. Only one pair at a time. |
| **Raiments of the Eye** (4 pieces) | +10% runes each, **+60% with the full set**. Each piece you own makes the next one cost more (2,500, 5,000, 10,000, then 20,000 runes). |
| **Master Runecrafter** (upgrades each eye piece) | +10% XP each, **+50% with the full set**. |
| **Ethereal outfits** (law, blood, wrath) | 5 pieces each. Full set: 5% chance to double that rune (and its XP), +2 pouch essence, 10% of other runes crafted also given as that rune, and it unlocks that rune's staff. |
| **Infinity outfit** | Needs all three ethereal sets. 7% double chance, 5% chance to keep pouch essence, 5,000 law/blood/wrath runes every 5 minutes, battlestaff drops rolled twice, +6 pouch essence. |
| **Blood essence** | +50% blood runes and XP for the next 1,000 blood runes crafted. |
| **Demonic / Sinister offering** | Convert elemental (or catalytic) runes into another rune of the same kind, at 20 to 1. |
| **Daeyalt / Dark essence** | Unlock those essence types. |
| **Ourania Altar** | Unlocks the Ourania Altar. |
| **Staves** | See [Battlestaves and staves](#battlestaves-and-staves). |
| **Scar Access** | See [The Scar](#the-scar-and-runic-extracts). |

Hover over any item in the shop to see exactly what it does next.

---

## Battlestaves and staves

**Battlestaves** are a rare drop: each craft has a 1 in 1,000 chance. You can only carry **one at a time**, so you don't roll for one while holding one. With the Infinity outfit, the drop is rolled twice.

**Staves** are bought in the Upgrades shop for **30,000 of that rune, 10,000 cosmic runes and a battlestaff**.

- **Effect:** a staff gives **unlimited runes of its type** for the rest of the run, shown as ∞ in the rune pouch.
- **One at a time:** buying a new staff replaces your current one.
- **Unlocks:** Law, Blood and Wrath staves need the matching ethereal outfit. Staves aren't available in ZMI mode.

---

## The Scar and runic extracts

Runic extracts come from the Guardians of the Rift's Scar essence mine. They trade some XP for a lot more runes.

1. **Unlock:** buy **Scar Access** in the Upgrades shop for 5,000 earth, 5,000 water and 2,000 cosmic runes.
2. **Mine tainted essence:** pick **Tainted** in the essence picker. Each chunk you mine is 5 tainted essence. It doesn't go in your inventory, so a full inventory never stops you.
3. **Make extracts:** open **The Scar** window and turn tainted essence into extracts.
4. **Craft as usual:** with "Use extracts" on, each essence you craft uses one matching extract for **flat bonus runes**.

| Extract | Boosts | Bonus per essence | Cost per extract |
|---|---|---|---|
| Warped | air, earth, water, fire | +3 | 1 tainted essence |
| Twisted | cosmic and combination runes | +2 | 1 tainted essence + 2 fire runes |
| Mangled | astral, law | +2 | 1 tainted essence + 1 cosmic rune |
| Scarred | blood, wrath | +2 | 1 tainted essence + 1 law rune |

- **No XP:** extract bonus runes give **no XP** and **ignore every multiplier**. They help you buy things, but don't speed up levels or prestige.
- **The trade-off:** time spent mining tainted essence isn't spent mining real essence. In testing, extracts gave roughly **70–95% more runes for about 20–25% less XP**.
- **Refunds:** "Refund all" returns 90% of the rune fee (warped extracts have no fee, so they can't be refunded).
- **Prestige:** Scar access, tainted essence and extracts all **reset**.

The numbers are in [`src/extracts.js`](src/extracts.js).

---

## Prestige

Prestige resets your run in exchange for **guardian stones** and a **permanent boost**.

- **When:** you can prestige once you reach **Runecraft level 99** in the current run. The Rift Shop button appears at level 99, or after your first prestige. Requiring 99 means every run is a full run, and the level milestones can't be farmed by resetting early.
- **What you get:**
  - Elemental and catalytic guardian stones, to spend in the Rift Shop.
  - **+2% XP and runes, permanently, for every stone you get.** For example, 20 stones adds +40%. Spending stones in the Rift Shop doesn't lower the boost; it counts stones earned, not stones held.
- **What resets:** your level, XP, runes, inventory, pouches, everything from the Upgrades shop (essence miner, talismans, auto altar, pouches, gloves, eye and Master pieces, ethereal outfits, staves, offerings, essence types, Ourania, Scar), battlestaves and the Infinity timer.
- **What stays:** guardian stones, your prestige level and boost, everything bought in the Rift Shop, the Abyssal Lantern, lifetime stats, the game log and your game mode.

The prestige window shows exactly what you'll get before you confirm. Hovering over the Prestige button shows how close you are to your next stone.

---

## How guardian stones are calculated

### In plain terms

Stones come from **two places**:

**1. A milestone reward.** Every run, reaching certain levels gives a fixed bonus of **both** kinds of stone:

| Level reached this run | Bonus (each kind) |
|---|---|
| 50 | +1 |
| 75 | +1 |
| 92 | +1 |
| 99 | +2 |
| 126 (virtual level, about 188.9M XP) | +5 |

Since you need level 99 to prestige, every run gives at least **+5 elemental and +5 catalytic** from milestones. Pushing on to 126 adds 5 more of each.

**2. An XP reward that gets stingier over time.** The game tracks all the XP you've ever earned, across every prestige.
- XP from **elemental** altars (air, earth, water, fire, combination runes) earns **elemental** stones.
- XP from **catalytic** altars (cosmic, astral, law, blood, wrath) earns **catalytic** stones. Ourania XP is split by the runes it rolls.
- The more XP you've ever earned, the more each new stone costs. It works like a level-up bar that gets longer every level. Your first few stones come fast; later ones take much bigger piles of XP.
- Each prestige pays the stones you've earned **since your last prestige**, so prestiging early or late adds up to the same total.

**What that means:** your first run to 99 gives roughly **10 of each kind** (about 20 stones, so +40% boost). Later runs to 99 give roughly **6–7 of each** (about 13 stones, so +26%). One giant run can't buy the whole shop; steady runs fill it, in about 12–14 runs to 99. The boost doubles your runes and XP after about 3–4 runs.

### Exact formula

For each kind (elemental and catalytic):

```
stones from XP = floor(√(lifetime XP ÷ 250,000)) − floor(√(lifetime XP at your last prestige ÷ 250,000))
stones         = stones from XP + milestone bonus
```

So the n-th stone of a kind needs n² × 250,000 lifetime XP of that kind: 250K for the 1st, 1M for the 2nd, 6.25M for the 5th, 25M for the 10th.

**Example: prestiging at exactly level 99** (13,034,431 XP), with XP split evenly between elemental and catalytic altars:

| Prestige | Lifetime XP of each kind | From XP | + Milestones | Total (each kind) |
|---|---|---|---|---|
| 1st | 6.5M | 5 | 5 | **10** |
| 2nd | 13M | 2 | 5 | **7** |
| 3rd | 19.6M | 1 | 5 | **6** |
| 4th | 26M | 1 | 5 | **6** |

The tuning numbers (250,000 and the milestones) are at the top of [`src/prestige.js`](src/prestige.js).

---

## The Rift Shop

Bought with guardian stones. Everything here is **kept through prestige**.

| Item | Cost (elemental / catalytic) | What it does |
|---|---|---|
| Runecrafting Cape | 2 / 2 | +1 Runecraft level for altar requirements |
| Trimmed Runecrafting Cape | 20 / 20 | Ignores all altar level requirements |
| Binding Necklace | 12 / 6 | Unlocks combination runes |
| Ring of the Elements | 5 / 2 | Doubles runes and XP at elemental altars while charged. Charge it from your inventory with elemental and law runes (1 of each per charge). |
| Smashing! (3 levels) | 3/4, 6/8, 10/12 | A stronger autominer: 10, 20, then 30 essence per second. Needs Essence Miner maxed. |
| Primordial Crystal | 4 / 6 | 50% chance to mine an extra essence (manual and autominer) |
| Pegasian Crystal | 4 / 3 | Each essence mined also gives a random rune you can craft (any rune with the Trimmed Cape) |
| Eternal Crystal | 15 / 15 | Double XP when crafting |
| Abyssal Lantern (4 levels) | 2/2, 4/4, 6/6, 10/10 | See [The Abyssal Lantern](#the-abyssal-lantern) |

The prices are in one `PRICES` table at the top of [`src/sections/PrestigeSection.jsx`](src/sections/PrestigeSection.jsx).

---

## The Abyssal Lantern

A Guardians of the Rift reward, bought and upgraded in the Rift Shop. Each level unlocks the next log, in OSRS Firemaking order:

| Level | Log | Effect |
|---|---|---|
| 1 | Willow | +5% runes crafted |
| 2 | Blisterwood | +20% blood runes crafted |
| 3 | Magic | +10% runes crafted |
| 4 | Redwood | +5% runes crafted, and a 5% chance per craft to double the XP that counts toward guardian stones |

- **Choosing a log:** buying a level lights its new log. Click the lantern in your inventory to switch to any log you've unlocked, for free.
- **Which runes it affects:** crafted runes only, not extract bonuses.
- **Best log:** Magic for runes, Redwood for prestige stones, Blisterwood for blood-rune runs.

The numbers are in [`src/lantern.js`](src/lantern.js).

---

## How bonuses stack

Almost every bonus **multiplies** the others, so they snowball.

**Runes from a craft:**

```
essence × eye set × (1 + prestige boost) × talisman level × ring × double rolls × blood essence × lantern
  + extract bonus (flat)
  + ethereal 10% conversion
```

**XP from a craft:**

```
rune XP × essence × essence type × Eternal × ring × gloves × double rolls × blood essence
  × (1 + prestige boost) × Master Runecrafter set
```

- **What adds up:** pieces within one set add together (eye pieces +10% each, Master pieces +10% each, talisman levels +10% each). The set as a whole then multiplies everything else.
- **Why it snowballs:** a late-game air craft with dark essence (2×), Eternal (2×), gloves (2×), a charged ring (2×), the Master set (1.5×) and a +50% prestige boost (1.5×) gives about **36× the XP** of a fresh start.
- **What doesn't snowball:** extracts add flat runes after all multipliers. Guardian stones use a square root, so doubling your XP gives only about 1.4× the stones from XP.

---

## Game modes

| Mode | Description |
|---|---|
| **Normal** | The default mode. |
| **ZMI (Z.M.I Crafter)** | Only the Ourania Altar. No normal altars, staves or Scar. |
| **Ironman** | No prestige and no Rift Shop: one long run. |

Each mode has its own separate save.

---

## Inventory, stats and the game log

- **Inventory panel:** your 28 essence slots, plus stacks for battlestaves, pouches, gloves, blood essence, the ring (click to charge), offerings (click to use), tainted essence, extracts and the lantern (click to change logs).
- **Stats tab** (bar-graph icon above the inventory): runes crafted, essence mined, battlestaves found, total XP and total essence. The top number is this session; the bottom is all time. All-time stats survive prestige and are only cleared by Reset.
- **Game log** (Log button in the top bar):
  - **What it records:** run starts, sessions, every purchase with its cost, level ups, battlestaff drops, prestiges, and a click-speed summary every minute you're clicking.
  - **Live numbers:** run time and your current, average and best clicks per second.
  - **Limits:** it keeps the last 300 events.

---

## Saving

- **Automatic:** the game autosaves every 30 seconds and whenever you switch tabs or close the page. The Save button saves immediately.
- **Export / Import** (the arrow buttons in the top bar): copy your save as text to back it up or move it to another browser. The export includes every mode.
- **Reset:** wipes everything in every mode, including stones, prestige and stats. It can't be undone, so export first if you might want your save back.
