---
title: Privacy and security
nav_title: Privacy and security
section: EDGEmobile
order: 8
description: "How EDGEmobile keeps others out of your game: the private web address and the two conditions, paired phones and their keys, what a phone can and cannot reach, what stays on your PC and on your phone, what Cloudflare carries, and what to do if you are unsure about a phone."
reviewed: 2026-12-31
---

# Privacy and <span class="y">security</span>

**EDGEmobile is not released yet.** This page describes what is built on its `main`, for review before the first release.

EDGEmobile connects your phone to your game through the internet, so it is fair to ask who else could. This page sets it out plainly: what guards the way in, what a phone can reach once it is in, what is kept where, and what Cloudflare sees.

| On this page | |
|---|---|
| [Who can get in](#who-can-get-in) | The two conditions |
| [How a paired phone comes back](#how-a-paired-phone-comes-back) | Its own key |
| [The rules that keep it that way](#the-rules-that-keep-it-that-way) | Every rule, and why |
| [What a phone can reach](#what-a-phone-can-reach) | EDGEmobile and its apps, nothing else |
| [What stays on your PC](#what-stays-on-your-pc) | And on your phone |
| [What Cloudflare carries](#what-cloudflare-carries) | And what the loader's host sees |
| [If you're unsure about a phone](#if-youre-unsure-about-a-phone) | Disconnect, Stop |

## Who can get in

EDGEmobile's tunnel gives your PC a private web address that your phone can reach from anywhere. **The address alone lets no one in.** A phone gets in only when both are true:

1. **It has the QR code's link, with its one-time key.** The key is 128 random bits. It works once, and only for about a minute. It cannot be guessed, and an old QR code from a screenshot or a stream has already run out.
2. **You allowed it at the PC.** The game shows the phone's six-digit pairing code with **Allow** and **Deny**, and nothing happens until you press Allow. If someone else scanned your code first, their code won't match the one on your phone: press Deny.

Neither is enough alone. A valid link without your Allow waits until it runs out; your Allow can only go to a phone that brought a valid link.

## How a paired phone comes back

When you allow a phone, it makes a key pair of its own in its browser. The private half is made so that the browser signs with it but never hands it out, not even to the page that asked for it. Your PC keeps only the **public** half.

Each time the phone connects, your PC sends a fresh random challenge. The phone signs it, together with the address it is talking to, and your PC checks the signature. So:

- a paired phone needs no new QR key and no new Allow, even after the address changes;
- a copy of your PC's list of phones lets no one in, since it holds public keys only;
- a page somewhere else, even one that tricked the loader into showing it, gets signatures that name *its* address, which your PC refuses.

## The rules that keep it that way

| Rule | Why |
|---|---|
| One pairing waits at a time, and repeated tries from one address are answered more slowly | Nobody can flood you with requests or Allow prompts |
| Every refusal looks the same, after a short pause | A refusal gives no hint of what was wrong |
| **Paired phones** lists each phone with **Disconnect**, which drops its key | You can remove a phone at any time |
| A phone can use only what EDGEmobile and its apps offer. It never reaches REDnode's own tools, its MCP server or your files | A paired phone cannot run code in your game |
| EDGEmobile's server listens on `127.0.0.1` only | A phone reaches it only through the tunnel, never over your home network |
| Only the phone page itself may open the live connection: the request must come from the tunnel's own address | Other websites your phone visits cannot use its session |
| Through the tunnel, only the loader may show the phone page in a frame | No other website can wrap your phone page in its own |
| Closing the game stops the server and the tunnel | Nothing stays open after the game |

Before a phone is in, the address serves only files that are code: the phone's own software, the pairing screen and the pages of the mobile apps you installed. They hold no game data and no secrets. Everything from the game travels over the live connection, which only a paired phone, or one you just allowed, gets.

## What a phone can reach

| A paired phone can | A paired phone cannot |
|---|---|
| See EDGEmobile's home screen, with Night City's time, district and rain | Reach REDnode's own tools, its console, its MCP server or its windows |
| Change the theme | Read or write files on your PC |
| Open the mobile apps you installed, and through each app, that app's own package | Call any other package |
| | Reach anything else on your home network |

**Mobile apps** add one more wall: each app runs walled off from the phone's sign-in, its key and the other apps, and can fetch nothing on the network. It talks only to its own package on your PC. That package is an ordinary REDnode package, so install apps from people you trust, as with any mod. See [Mobile apps](mobile-apps.html#what-an-app-may-and-may-not-do).

**The phone in the game** signs in with a session EDGEmobile gives EDGEphone alone, which works only on your PC and is refused through the tunnel.

## What stays on your PC

In EDGEmobile's data folder, `%APPDATA%\@rednode\overlay\packages\edgemobile\`:

| File | Holds | Secret? |
|---|---|---|
| `phones.json` | Each paired phone's public key, its name (its browser and system) and when it was last seen | No: public keys let no one in |
| `settings.json` | Your choices and the tunnel's local port | No |
| `cloudflared\` | Cloudflare's program, checked against a pinned checksum | No |
| `tunnel.json`, `tunnel.log` | The running tunnel's details and its log, for troubleshooting | The log may hold the tunnel's current address. Don't post it while the tunnel runs |

**On your phone**, the loader keeps the phone's key in its own storage at `mobile.edgemodders.ai`, apart from every other site. It keeps nothing from the game.

**What leaves your PC:** what the phone shows, and only to your paired phones. Nothing from your game goes to Edgemodders: its server at `mobile.edgemodders.ai` only hands your phone the loader page. Photos from the dock's **Camera** stay on your phone. **Share** buttons in apps send only what the app hands over, to the app you pick, after your tap.

## What Cloudflare carries

The tunnel is Cloudflare's free quick tunnel. Traffic between your phone and Cloudflare, and between Cloudflare and your PC, is encrypted. But a quick tunnel ends the encryption at Cloudflare's edge, so Cloudflare's servers could read what passes through, as with any website behind Cloudflare. Encrypting the phone's messages end to end, so that Cloudflare carries only what it cannot read, is an idea for later, not built.

Cloudflare's quick tunnels are meant for testing, with no promise of uptime. That suits a game companion; just know that a tunnel can sometimes fail to start, and a second **Start** usually helps.

**The loader's host** sees only that your phone loaded the loader. Your PC's address and the one-time key are written after a `#` in the QR code's link, a part a browser never sends to any server.

## If you're unsure about a phone

| If | Do |
|---|---|
| A phone you don't recognise is in **Paired phones** | Press **Disconnect** beside it. It is gone at once, and cannot come back without a fresh QR code and your Allow |
| You showed your QR code on a stream or in a screenshot | It works once and runs out in about a minute. If a pairing code shows up that isn't your phone's, press **Deny** |
| You want nobody connected for now | Press **Stop the tunnel**. The address is gone until the next **Start** |
| You lost your phone | **Disconnect** it. Its key is then useless |
