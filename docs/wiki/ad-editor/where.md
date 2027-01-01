---
title: Where your ad shows
nav_title: Where it shows
section: REDcode Ad Editor
order: 6
description: "The three ways to put an ad from REDcode's Ad Editor into Night City: in the districts, instead of the game's ads, or on one single screen. What each needs, what players need, and what is seen from far away."
reviewed: 2027-01-01
---

# Where your ad <span class="y">shows</span>

An ad that hangs nowhere is never seen. There are three ways to hang one, and you can use them together. All three are in the right column when nothing is picked: click in the dark area beside the picture, or press `Esc` until the column begins with **Ad**.

| | [In the City](#in-the-city) | [Instead of](#instead-of) | [On This Screen](#on-this-screen) |
|---|---|---|---|
| **Where** | Somewhere in the districts you tick | Wherever the ads you pick hang | On the one screen you pick |
| **How sure is it?** | The game chooses among dozens of ads | Certain where a screen always shows that ad, else the game chooses | Certain |
| **What is lost** | Nothing | The ads you pick | That screen's own ads |
| **Players need** | TweakXL | TweakXL | TweakXL and ArchiveXL |
| **Use it for** | A brand that belongs to the city | A makeover, or being seen more often | The sign over your own shop |

| Also on this page | |
|---|---|
| [From a sector's 3D view](#from-a-sectors-3d-view) | Pick the screen without the game |
| [From far away](#from-far-away) | What large billboards do |
| [What to tell your players](#what-to-tell-your-players) | Text to paste |

## In the City

The game has a list of ads for each district, and your ad joins the lists you tick. A new ad has all of them on.

- **All** and **None** tick or untick everything.
- The names: Kabuki, Little China, Northside, Arasaka Waterfront, City Center, Japantown, Charter Hill, North Oak, The Glen, Vista Del Rey, Wellsprings, Rancho Coronado, Santo Domingo, Pacifica, Badlands, Spaceport.
- **Screens with no district** is one more list, for screens that name none.

**How often will I see it?** Nobody can promise that. The lists are long: Kabuki's has 56 ads and Little China's 76, and the game decides which one a screen gets. In tests, a new ad was on about half of the screens in one street and on none in the next. A few things help:

- Tick more districts, not fewer.
- Make more than one ad for your brand.
- Keep all nine **Shapes**. A screen shows your ad only in a shape it has.
- Take the place of a few of the game's ads too, as below.

Two more things to know. A screen names its own list, and near a border that may be the next district's. And roughly one screen in seven always shows one certain ad and never one from a list.

## Instead of

Your ad takes the place of game ads you choose, in every list and on every screen that asks for them.

1. Under **Instead of**, press **Choose Ads**.
2. Type part of a name, such as `tiancha`, and tick the ones you want. Delete the word and type another: your ticks stay.
3. Press Enter.

**You should see** their names under **Instead of**, each with a **Remove** button.

- Many ads are there twice: a still one, and one with **Animated** in its name. Tick both, or the other goes on showing.
- The grey text beside a name says in how many lists the ad is. "only on screens that ask for it" means that it is in none.
- "taken by" and a name means that another ad of your project has it already.
- To find the name of an ad you saw in the game, go through **The game's ads** at the left. Its pictures help.

No file of the game is replaced. Two mods get on as long as they take different ads.

If your ad has no drawing for a shape that the game's ad has, **Apply** makes one from your ad's own shape. So no screen stays empty, even if you unticked that shape.

## On This Screen

One screen of the city shows your ad, always and alone. The same screen elsewhere, and the one next to it, stay as they are.

You need REDbridge 0.25.0 or later. If yours is older, **Apply** says so. Run **REDcode: Update REDbridge**.

There are two ways to pick the screen.

**In the running game**, standing in front of it:

1. Start the game with [REDnode](../rednode/) installed, load a save, and walk to the screen.
2. In the Ad Editor, with nothing picked, press **Pick a Screen**.

   **You should see** a list with the nearest screen first, such as "16:9, 12 m from V". Under each is its name and place. The list goes out to 80 metres.

3. Tick the one you mean. Its shape and distance tell you which it is. Press Enter.

**You should see** the screen under **On This Screen**, such as "16:9 at -1405, 1311, 16".

The list is complete only with the [world index](../redcode/sectors.html#the-world-index), a list of everything in the city that REDcode makes once, in about half an hour (**REDcode: Build World Index**). Without it, REDcode looks only in the piece of the city V stands in, and says so.

**Without the game**, from a sector: see [below](#from-a-sectors-3d-view).

In the list, **Show** opens the place in 3D and **Remove** gives the screen back to the game. **Apply** does the rest: if the ad has no drawing in the screen's shape yet, it makes one.

Want the ad on this screen only? Press **None** under **In the City**.

**What happens in the game.** The mod takes the game's screen out and puts an exact copy in its place, with your ad named on it. So:

- Two mods that want the same screen get in each other's way. So does a mod that replaces that whole piece of the city.
- After a game update the top bar says **Game updated**. Press **Apply**: REDcode finds the screen again by its place. If the screen is gone, a message asks you to take it out of the list and pick another.

Some screens cannot be picked:

| REDcode says | What to do |
|---|---|
| "this screen has a shape of its own, which an ad made here cannot have." | Pick another. Vending machines are like this |
| Another ad "has this screen already" | Open that ad and press **Remove** beside the screen |
| "the project has its own copy of" and a sector's name | Your project changes that piece of the city itself. Open that copy, and on the screen set `enableOverride` to true and `adOverrideTDBID` to your ad's record: the first line of its `.yaml` file, such as `Adverts.my_first_ad_noodle_night` |

## From a sector's 3D view

A **sector** is a piece of the city in one file. REDcode draws it in 3D, and its ad screens have a button for this. Here is the whole way, with a real billboard in Little China:

1. Open your project. Press `Ctrl+Shift+P`, type `Search Game Files` and pick **REDcode: Search Game Files...**.
2. Type `exterior_-22_20_0_0.streamingsector` and press Enter on it.
3. Press **3D** in the tab that opens, and wait until the street is drawn.
4. In the box at the bottom, type `poor_digital_billboard_g` and press Enter.

   **You should see** two billboards selected, beside each other.

5. Click the one you want. In the panel that opens, look at the row **Links** and press **Show My Ad**.
6. Pick one of your ads, or **New Ad**. For a new one, type a name and press Enter.

**You should see** the Ad Editor with that ad, and the billboard under **On This Screen**. A new ad made here has the screen's own shape, and no district is ticked.

{% include shot.html caption="Show My Ad on a billboard" src="/assets/shots/ad-editor/show-my-ad.webp" alt="A sector's 3D view in REDcode with a street billboard picked, and Show My Ad in the Links row of its panel." shows="The sector exterior_-22_20_0_0.streamingsector in 3D, the camera framed on the two billboards named poor_digital_billboard_g, one of them picked, its panel open with the Links row and the Show My Ad button visible. The search box at the bottom still has poor_digital_billboard_g in it." %}

For a screen you know from the game, stand in front of it and use **Pick a Screen**, or [Open Sector Here](../redcode/sectors.html#in-the-game), which opens the piece of the city V stands in.

## From far away

The largest billboards change when you walk away. Past a certain distance the game shows a still picture there instead of the ad. That picture is the game's own and not yours.

One billboard, 14.7 metres wide, did this beyond about 127 metres, and showed the new ad again on the way back. One 12.9 metres wide still showed the new ad at 109 metres. Whether smaller ones do it at all is not known.

Some of the game's moving ads also stand still when you are farther away: All Foods 2 moves close by, and from about 35 metres it holds one picture. Whether ads of your own ever do that is not yet known.

**Colors.** In the game an ad looks brighter and paler than in the editor, since a screen glows. Strong, dark colors survive that better than pastels.

## What to tell your players

The names of the frameworks must be on your mod's page: without them nothing shows, and nothing says why. Copy the one that fits.

For ads under **In the City** and **Instead of**:

```text
Requirements
- RED4ext
- TweakXL

Installation
Install with a mod manager, or extract the zip into your Cyberpunk 2077 folder.
Start the game anew: ads are read when the game starts.

What to expect
The new ads hang among the game's own. The game decides which screen shows
which ad, so you may have to walk a little to meet them.
```

For an ad with a screen under **On This Screen**:

```text
Requirements
- RED4ext
- TweakXL
- ArchiveXL

Installation
Install with a mod manager, or extract the zip into your Cyberpunk 2077 folder.
Start the game anew.

Where to find it
<district and nearest fast travel point, such as: Little China, ...>

Compatibility
Changes one screen. Another mod that changes the same screen, or that
replaces the same piece of the city, can get in the way.
```

At the end of the right column the Ad Editor says what the ad needs: "Players need TweakXL for the ad to show.", or with ArchiveXL as well.

How to make the zip: [Sharing your mod](../redcode/pack-install.html#sharing-your-mod).
