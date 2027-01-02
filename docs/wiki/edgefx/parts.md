---
title: Parts of an effect
nav_title: Parts
section: EDGEfx
order: 6.5
description: "Build an effect in layers with EDGEfx 0.1.1: Add Part... (plain, from one of the game's effects, or drawn from your words), Add Light..., Starts at and Remove on a copy's page, how timing works in an effect that loops or plays once, fx_parts for assistants, and steps that passed in the game."
reviewed: 2027-01-02
---

# Parts of an <span class="y">effect</span>

Most of the game's effects are made in layers. A fire has seven parts: flames, heat shimmer, smoke and more. An explosion has a dozen. Since EDGEfx 0.1.1 you can build an effect of your own the same way: add a part, add a light, say when each one starts, and take a part away.

It works on your own copies only: an effect on the Desk, in your project or in the Library. The game's own effects are never changed. To start from one of them, press **Clone to the Desk** first ([Desk, Project and Library](desk-project-library.html)).

{% include shot.html src="/assets/shots/edgefx/parts-on-the-page.png" caption="Parts on the page of a copy of your own" alt="The page of Purple Burst, a copy on the Desk: it plays once for 3 s with 3 emitters and 1 light. The Timeline has the light, with Starts at and Remove, and three rows of particles, the last of which starts at 1 s. Under Parts are Add Part... and Add Light..., then the first card with Play This, Picture..., Remove and Starts at 0. The game's own picture is left blank in this screenshot." shows="The page of a purple burst made in Create, after two parts and a light were added: the Timeline with the light and a Starts at box on each row, and under Parts the buttons Add Part... and Add Light..., then each part's card with Play This, Picture..., its own Starts at and Remove." %}

| On this page | |
|---|---|
| [Where the buttons are](#where-the-buttons-are) | Under **Parts**, and on the **Timeline** |
| [Add Part...](#add-part) | The four kinds of part you can add |
| [Add Light...](#add-light) | A light in a colour you pick |
| [Starts at](#starts-at) | When each part begins |
| [Remove](#remove) | Taking a part out |
| [How timing works](#how-timing-works) | Loops, effects that play once, and parts that start together |
| [With an assistant](#with-an-assistant) | The tool `fx_parts` |
| [Try it](#try-it) | A burst in layers, from the test that passed in the game |
| [Messages you may see](#messages-you-may-see) | |
| [Not in this version](#not-in-this-version) | |

## Where the buttons are

Open the page of a copy of your own. Each part of the effect has a card under the heading **Parts**. (Before 0.1.1 that heading said **Emitters**. An emitter and a part are the same thing.)

| Button | Where | What it does |
|---|---|---|
| **Add Part...** | Top of **Parts** | Adds another part. You pick what it is, then when it starts |
| **Add Light...** | Top of **Parts** | Adds a light in a colour you pick |
| **Starts at** | On each part's card. For lights, sounds and the rest, on their row of the **Timeline** | When it begins, in seconds from the start of the effect. Type a number and it is saved |
| **Remove** | On each part's card. For lights, sounds and the rest, on their row of the **Timeline** | Takes it out, after asking |

The buttons every part had before are still there: **Play This** plays the part alone in the game, **Picture...** gives it another picture ([Pictures](pictures.html)), and **Colour...** on the page can colour one part or all of them ([Changing an effect](changing.html)).

A page of one of the game's own effects has none of these four. It shows its parts to read, with **Play This**.

## Add Part...

**Add Part...** asks what the new part should be. There are four kinds:

| Pick | What you get | Costs |
|---|---|---|
| **From Words...** | A part with a picture sheet drawn from your description by OpenAI, on your own key. It asks for the words, then how it plays and its colour | About $0.11 |
| **From One of the Game's Effects...** | One part of any of the game's effects: just the sparks of an explosion, or one flame of a fire. It asks which effect, then which of its parts | Free |
| **Plain, with a puff of smoke** | One of Create's four plain starts: **One burst**, **One spot, again and again**, **Many at once, scattered** or **Rising, again and again**. It shows a puff of the game's smoke until you give it a picture with **Picture...**. It asks for a colour | Free |
| **All of one of the game's** | All the particles of one of Create's ten game effects: a fire, smoke, steam, dust, sparks, electricity or an explosion. Its light is not taken along: **Add Light...** adds one | Free |

Then it asks when the part starts, in seconds: `0` is with the start of the effect. The part is added, the page opens again with it, and a message says "... is added. Press Play Live to see it."

- **From Words...** costs money on your own OpenAI key, about **$0.11** a sheet of 64 pictures. The question that asks for your words says the price. The picture is kept in `%LOCALAPPDATA%\EDGEfx\made`, so you can use it again for free with **Picture...**. [Create](create.html#what-generate-costs) explains the price and your key.
- **From One of the Game's Effects...** takes a part whole, as the game has it. A part that is small in the game stays small: in a test, the sparks of a small hit were 12 sparks a few millimetres long, living at most 0.175 s, and too small to see flying. The welding sparks, `sparks_long_lifetime` of `lib_sparks_welding_big_01`, fly out well.
- The plain starts are the same as in [Create](create.html#start-from-the-four-plain-starts).

## Add Light...

**Add Light...** asks for a colour, then when the light starts. In an effect that loops, the light flickers. In an effect that plays once, it is a flash.

The light shows on the **Timeline**, where it has its own **Starts at** and **Remove**.

## Starts at

Type a number in a part's **Starts at** box, from 0 to 120 seconds. The part moves, and the page says "It starts at ... s." So smoke can follow a burst a second later, or a flash come half a second in.

- **A part keeps its length** when it starts somewhere else.
- **Parts that came together start together.** The parts of a game effect you took whole share one start, so they move together. A part you add has a start of its own.
- When a move cannot be made, EDGEfx says how late the part can start, and moves nothing. See [How timing works](#how-timing-works).

## Remove

**Remove** on a part's card asks first: "Remove ... from ...?" **Remove** takes it out of this copy; **Cancel** keeps it. While it asks, the other **Remove** buttons and **Starts at** boxes are faded. To get a removed part back, add it again.

The last part of an effect cannot be removed: remove the effect from the Desk instead.

## How timing works

An effect either loops (plays on until it is stopped) or plays once. The rules differ a little:

| | In an effect that loops | In an effect that plays once |
|---|---|---|
| A part that starts late | Has to end by the time the loop starts over. If it would not, EDGEfx says how late it can start, and moves nothing | The effect grows to hold it, and shrinks again when the part moves back or is removed |
| A part that plays once | Plays again in each loop | Plays once |
| A new part that is too long for the rest of the loop | Runs to the loop's end, and keeps ending there when it moves | |
| A new part that fits | Keeps its length. Moved as late as it can go, it stops a hundredth of a second before the loop starts over | Keeps its length |

Some of the game's effects already have parts that run past their own end. Those keep their length. Where an effect plays the same parts more than once, a new start moves each time they play by as much.

EDGEfx's own check tried this over 626 of the game's effects: a part and a light added, moved and taken away, then every other part taken away one at a time. Over 6,000 steps, none went wrong, and the 60 files it wrote out read back the same.

## With an assistant

An AI assistant can do the same through EDGEfx's MCP server, with the tool `fx_parts`: add a part (plain, one part of one of the game's effects, or drawn from a description), add a light, move a part to another start, or take one away. It asks you first. Drawing from a description costs about $0.11, and the assistant is told to name the price and have your yes first. See [Assistants](assistants.html).

## Try it

These are the steps of EDGEfx's test "Parts, on the page". All seven passed, by EDGEweb's runs in the game between 2026-12-28 and 2026-12-30. You need the game running with a save loaded, REDnode, Codeware and EDGEfx's app, allowed to swap archives ([Play in the game](play.html)). Only step 4 costs money.

**Before:** a purple burst on your Desk. To make one for free: in [Create](create.html), pick **One burst** and **Purple**, and press **Create**. (The test used a burst drawn from words; a plain one works the same.)

| | Do | You should see |
|---|---|---|
| 1 | Open your purple burst. Under **Parts** press **Add Part...**, **From One of the Game's Effects...**, pick `lib_sparks_welding_big_01`, then its **sparks_long_lifetime**, and start at `0`. Then **Play Live** | Bright orange sparks fly up and out of the burst each time it plays |
| 2 | **Add Part...**, **Rising, again and again**, **White**, start at `1`. **Play Live** | Smoke rises a second after the burst |
| 3 | **Add Light...**, **Purple**, `0`. **Play Live** | The burst lights what is around it, in purple |
| 4 | **Add Part...**, **From Words...**, `a ring of lightning closing on itself`, **One burst**, **Cyan**, `0.5`. **Play Live**. This costs about $0.11 | A ring of lightning, half a second in |
| 5 | Set **Starts at** of the ring to `1.5`, and **Play Live** | The ring comes later |
| 6 | **Remove** on the smoke, then **Remove** in the question. **Play Live** | It asks first. The smoke is gone, and the rest is as it was |
| 7 | Ask Claude Code, connected to EDGEfx: "Add the sparks of a small explosion to my purple burst, starting at 0.3 seconds, and play it." | It asks you first. Small orange-red sparks fly out of the burst from about 0.3 s on |

What the image service draws in step 4 is its own: in EDGEweb's run the ring grew out from a point and faded, more than it closed on itself. Step 7 was run through EDGEfx's server by script, not with a person typing in Claude Code, and Claude Code's own question was not seen.

Before these buttons were built, a test in the game (the owner's run, 2026-12-20) showed that the game plays parts added either way, a part that starts later, an added light, and an effect with parts taken away.

{% include shot.html src="/assets/shots/edgefx/parts-a-burst-in-layers-in-the-game.png" caption="A burst in layers, in the game" shows="In the game, in front of V: the purple burst from Try it with the welding sparks flying out of it and its purple light on the ground, after Add Part... and Add Light..." %}

## Messages you may see

| Message | Means | Do |
|---|---|---|
| "This effect starts over every ... s, so a part has to start before that." | The effect loops, and the start you typed is after its loop | Type an earlier start |
| "It can start from ... to ... s in, so that it ends by the time this effect starts over ..." | The part would run past the end of the loop | Pick a start in that range. Nothing was moved |
| "It cannot be moved: it lasts as long as the effect, or longer." | The part fills the whole loop | Leave it where it is |
| "A part can start from 0 to 120 seconds in." | The number is out of range | Type a number from 0 to 120 |
| "It is the only part of this effect. Remove the effect from the Desk instead." | The last part cannot be removed | Remove the effect, or add another part first |
| "That is what makes the effect loop." | You tried to remove or move the row that makes it loop | Leave it. To stop a loop, press **Stop** |
| "... carries no particles of its own." | That game effect keeps its particles in files of their own, which **From One of the Game's Effects...** cannot take a part from | Pick another effect |
| "Pictures from words need an OpenAI key that EDGEfx may use. See REDcode's Keys view." | **From Words...** has no key to draw with | Set your key in REDcode's [Keys view](../redcode/settings.html#the-keys-view) |

More in [Troubleshooting](troubleshooting.html).

## Not in this version

- **Changes over a particle's life**, such as a colour that fades or a size that grows. A part keeps what it came with.
- **A Properties view** to set each value of a part by hand.
- **Detail...** on each part, and [EDGEmat](../edgemat/)'s materials on the solid pieces an effect throws. Both are planned, not built.

## Next

- [Shatter](shatter.html): a 3D effect, a shape that breaks into burning pieces, each of them a part.
- [Changing an effect](changing.html): size, how many, life, speed and colour, on every part or one.
- [Pictures](pictures.html): another picture for a part.
- [Play in the game](play.html): **Play Live** and **Play This**.
