---
title: Theme Editor fonts
nav_title: Fonts
section: REDcode Theme Editor
order: 4
description: "Change the fonts of Cyberpunk 2077's menus and HUD: the six fonts and where they are used, choosing a font file or one from your PC, the size, the weights, languages a font cannot write, and the license of a font in a mod."
reviewed: 2027-01-01
---

# Theme Editor <span class="y">fonts</span>

Here you put a font of your own in the place of one of the game's, or make the game's own text larger or smaller. You see it at once on the game's screens.

To get here, open the Theme Editor (`Ctrl+Shift+P`, type `Open Theme Editor`, Enter) and click **Fonts** at the top left.

| On this page | |
|---|---|
| [The six fonts](#the-six-fonts) | And what each is used for |
| [Put in a font](#put-in-a-font) | From a file, or from this PC |
| [Size](#size) | For every text of that font |
| [Weights](#weights) | Regular, Medium, Bold |
| [Languages](#languages) | Letters a font does not have |
| [The font's license](#the-fonts-license) | Read this before you share |
| [Fonts the game does not take](#fonts-the-game-does-not-take) | |

## The six fonts

| Row | The game's font | Where you see it |
|---|---|---|
| **Main** | Rajdhani | Nearly everything a player reads: menus, quests, subtitles, items. About nine texts of ten |
| **Code** | Arame | The small lines like code that decorate the screens |
| **Headings** | Blender Pro | Some headings |
| **Orbitron** | Orbitron | Single places, and many of the city's ads |
| **Industry** | Industry | Single places |
| **Digital Readout** | Digital Readout | Single places: clocks and counters |

If you change only one, change **Main**.

Not sure which one a text uses? Click the text on the preview. The editor picks its font on the left.

## Put in a font

From the fonts on your PC:

1. On the left, click **Main**.
2. On the right, click **From This PC...**.
3. Type `trebuchet` in the list that opens. Tick **Trebuchet MS** and **Trebuchet MS Bold**, and press OK.
4. Click **HUD**, **Inventory** and the other screens above the preview.

**You should see** the menus in the new font, and **Size** at about 90% with the line "Its text is as wide as the game's."

{% include shot.html caption="Another font for Main" src="/assets/shots/theme-editor/fonts-side.webp" alt="The part Fonts: six rows with the sample Night City 2077 on the left, the Escape menu in another font in the middle, and sample lines, Choose Font, From This PC, Size and four weights on the right." shows="Part Fonts, row Main, with Fira Sans Regular, Medium, SemiBold and Bold chosen, screen Menu in the preview. The right side must show the sample lines, Size at 89%, 'Its text is as wide as the game's.' and the four weights with their font names." %}

From a file you downloaded: click **Choose Font...** instead, and choose one `.ttf` or `.otf` file, or several weights of the same font at once. Hold `Ctrl` to pick more than one.

The editor copies the font into the project, into `source/raw/theme`. Hold **Before** at the top to see the game's font again. **Reset**, at the bottom of the right side, takes yours out.

Trying a font that came with Windows is fine. Sharing it in a mod is another matter: see [The font's license](#the-fonts-license).

## Size

Each font has its own width. The same words can be a quarter wider in one font than in another, and then they no longer fit where the game puts them. So when you choose a font, the editor sets **Size** to where your text is as wide as the game's.

| You want | Do this |
|---|---|
| Larger text | Drag **Size** to the right, up to 200% |
| Smaller text | Drag it to the left, down to 50% |
| Larger text in the game's own font | Leave the font, and move **Size** only |

The line under the slider says how much wider or narrower your text is than the game's. From 9% wider on it warns: "Long headings can run over what stands beside them." In a test in the game a wide font made a long heading such as TECHNICAL ABILITY run onto its icon.

**Size** changes every text of that font, everywhere. Look at all six screens of the preview before you apply.

## Weights

A weight is how thick the letters are. The game uses several of each font: Main has **Regular**, **Medium**, **Semi-Bold** and **Bold**. Each is a file of its own.

When you choose several files at once, each of the game's weights gets the nearest of them. Choose one file, and it goes to all of them: the menus then lose the difference between normal and bold text.

To set one weight alone:

1. On the right, under **Weights**, click its row, such as **Bold**.
2. Choose a font file.

The row shows the name of your font, or **The game's**.

## Languages

A font can only show the letters its maker drew. The editor looks into your font and says what is missing.

| Language of the player | What they see |
|---|---|
| English, French, German, Italian, Spanish, Portuguese, Polish, Czech, Hungarian, Turkish | Your font. If it lacks letters of one of these, the editor names the language: "A player with that language sees gaps in the text." |
| Russian and Ukrainian | Your font, when it has all their letters: "Russian and Ukrainian get it too." When it has not, they keep the game's font |
| Chinese, Japanese, Korean, Thai, Arabic | Always the game's own fonts |

So a font without Russian letters breaks nothing for a Russian player. A font without Polish letters does break the text for a Polish player. Check the editor's line before you share the mod, and see [Tutorial: a readable font](tutorial-font.html) for a font that writes all of these.

The line about Russian stands under **Main** only, since in the game only that font has a Russian version of its own.

## The font's license

> **The font goes into your mod.** Whoever downloads your mod gets the font file. You may only share it if its license says so.

| The font | May you share it in a mod? |
|---|---|
| One under the SIL Open Font License (OFL), such as the fonts on [Google Fonts](https://fonts.google.com/) that say so | Yes, with the license text and the maker's name |
| One that says "free for personal use" | No. Ask the maker first |
| One you bought | Usually not. Read what you bought |
| One that came with Windows or another program | Usually not. Use it for yourself, and choose another for a mod you share |

The editor helps a little. Some fonts carry a mark of their maker that they must not be passed on, and then the editor warns: "Its maker marked it as not to be passed on." **No warning does not mean that you may share it.** Point the mouse at the line about the license to read what the font says about itself, if it says anything.

**Size** changes the font's file. Some licenses do not let you pass on a changed font under its old name. Under the OFL this matters when the license text names a "Reserved Font Name". If yours does, ask the maker or choose another font.

Put this on your mod's page, with your own font's details:

> This mod contains the font Fira Sans, Copyright (c) 2012-2015, The Mozilla Foundation and Telefonica S.A., under the SIL Open Font License 1.1. The license is in the file `OFL.txt` in the download.

## Fonts the game does not take

| You see | Why | Do this |
|---|---|---|
| "is not a font the game takes. Choose a .ttf or an .otf." | The file is of another kind: a collection of fonts (`.ttc`), or a web font (`.woff`, `.woff2`) | Look for the same font as `.ttf`. Most makers offer it |
| "Choose one of 12 MB or less." | The file is very large, often one with Chinese letters | Choose a smaller font |
| "ends too early: the file is damaged." or "is damaged and cannot be read." | A broken download | Download it again |
| "This file holds all its weights in one, and the game shows only the first." | A variable font. You can use it, but bold text will not be bold | Choose a file for each weight, if the font has them. They are often in a folder called `static` |
| "This .otf file has a size of its own that cannot be changed." | How some `.otf` files are made. There is no **Size** then | Use its `.ttf` version |

Does a new font show in the running game? That was not tried. Start the game again after you install it.
