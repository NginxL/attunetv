<div align="center">

# AttuneTV

### An ad-free home screen for your Fire TV

Keep your favorite apps in a glass dock over a new photograph each day. Add the weather or your calendar, then open the app you want with your remote. Home is free to use and works without an AI account.

**[Download the TV setup kit](https://github.com/thellis954/attunetv/releases/latest/download/AttuneTV-Setup.zip)** · **[Install on Fire TV](docs/install.md)** · **[Choose your TV](docs/setup.md)**

</div>

<a id="less-clutter-more-cinema"></a>

![AttuneTV Home on an Insignia Fire TV, with a cityscape at dusk, a clock and a glass dock of favorite apps.](docs/images/home-fire-tv.png)

*Captured on an Insignia Fire TV running a 0.5.0 development build. Later builds refine the glass panels and typography.*

<a href="https://raw.githubusercontent.com/thellis954/attunetv/main/docs/demo/companion-tour.mp4"><img src="docs/demo/companion-tour.gif" width="320" alt="15-second AttuneTV tour. See the ad-free Fire TV Home, ask about a character from your paired phone, then choose how to get started."></a>

**[Get the 15-second video (MP4)](https://raw.githubusercontent.com/thellis954/attunetv/main/docs/demo/companion-tour.mp4)** · [Download the carousel, cover and video (ZIP)](https://raw.githubusercontent.com/thellis954/attunetv/main/docs/demo/AttuneTV-media-kit.zip)

*First, Home on an Insignia Fire TV. Then, phone chat and provider setup in browser tests with an example conversation.*

## Make Home yours

Pin the apps you use most, put them in your preferred order and hide the ones you rarely open. Search installed apps from Home or jump to Amazon’s movie and show search. Scan the Home setup QR code to set your greeting, weather and calendar from your phone. You can also choose how long Home waits before entering ambient mode.

If you want the remote’s Home button to open AttuneTV, enable **Redirect Home button** in Settings. Switch it off to return to Amazon Home. Ad-free applies to the AttuneTV home screen. Streaming services control their own ads.

<table>
<tr>
<td width="50%"><a href="docs/images/apps-fire-tv.png"><img src="docs/images/apps-fire-tv.png" alt="AttuneTV all-apps grid with a bright focus outline on the selected AirPlay tile" width="100%"></a><br><strong>Your apps, beautifully organized.</strong><br>Open the grid with one press. Pin, move or hide.</td>
<td width="50%"><a href="docs/images/menu-fire-tv.png"><img src="docs/images/menu-fire-tv.png" alt="AttuneTV app menu controlled with the TV remote" width="100%"></a><br><strong>Made for the remote.</strong><br>Clear selection, readable labels and simple actions.</td>
</tr>
</table>

*Real Insignia grid and menu captures from 0.3.3; earlier artwork and styling. [All screenshot versions](docs/images/README.md).*

### A Home inside Samsung, too

Open AttuneTV to a photo, clock and your installed apps. Keep favorites in the dock, search your apps, and open **Ask** for the shared phone conversation. Everything on Home works without an AI account. Samsung's remote Home button still opens Smart Hub; pin AttuneTV there for quick access.

![Samsung Home layout with landscape, clock, round shortcuts and favorites dock](docs/images/home-samsung-browser.png)

*Browser capture with fixture app names; actual TV icon loading and layout geometry were checked separately. Samsung 0.2.1 is an in-app Home, not a system Home-button replacement. [Device checks](docs/device-checks/samsung-qn65q65fn.md).*

## Meet Ask with AttuneTV

### “How do those two know each other?”

When a familiar face turns up halfway through an episode, ask from your phone while everyone keeps watching. Tell AttuneTV the title, episode and how far you’ve watched. Your follow-up questions stay with that conversation.

**[Try the companion with a computer and phone](docs/ai-setup.md)**

<table>
<tr>
<td width="30%" align="center" valign="top"><a href="docs/images/companion-phone.png"><img src="docs/images/companion-phone.png" width="260" alt="Your phone becomes the viewing companion: show and episode context, AI conversation, typing and optional dictation"></a><br><strong>Your companion, in your hand.</strong></td>
<td width="70%" align="center" valign="top"><a href="docs/images/companion-tv.png"><img src="docs/images/companion-tv.png" width="100%" alt="The paired AttuneTV screen showing the same viewing context and conversation"></a><br><strong>One conversation, shared with your TV.</strong><br>Pair here. Return to your show. Keep asking on your phone.</td>
</tr>
</table>

*Actual phone and TV companion interfaces from browser tests. Answers and dictation use fixtures; these are not live AI answers or Samsung-device captures. [Screenshot details](docs/images/README.md).*

### Scan. Pair. Make it your companion.

Open AttuneTV on your TV—or open the [hosted preview](https://attunetv-samsung.vercel.app/tv) on a computer to try it. Your phone connects in its browser; there is no separate phone app to install.

1. **Pair.** Open **Pair phone**, scan the QR code and approve the matching number on the TV companion.
2. **Connect.** Follow the phone’s guided provider setup and enter your API key privately.
3. **Watch and ask.** Add the title, episode and progress, return to your streaming app, and ask from your phone. Type or use phone dictation where supported. Follow-up questions stay in the same conversation.

| Connect your provider | Tell it where you are in the story |
| :---: | :---: |
| [<img src="docs/images/phone-provider-setup.png" width="235" alt="Phone setup with OpenAI selected, links to pricing and API keys, and instructions to set a budget.">](docs/images/phone-provider-setup.png) | [<img src="docs/images/phone-viewing-context.png" width="235" alt="A viewer enters Severance, season 1 episode 2, and says they are 20 minutes in.">](docs/images/phone-viewing-context.png) |

*Phone-browser test captures. To use GPT, connect your own OpenAI API key. API usage is billed separately from a ChatGPT subscription.*

On Samsung, open **Ask** inside AttuneTV, then return to your streaming app and keep chatting on your phone. Fire TV streaming overlays are hidden in normal builds.

### From “what just happened?” to “tell me more.”

Ask a question, then follow it wherever your curiosity leads. The conversation keeps your supplied viewing context and earlier messages together, so the next question can build on the last.

| Your curiosity | Start a conversation |
| --- | --- |
| **Characters and connections** | “How are these two characters connected? I’m halfway through episode two.” |
| **History behind the story** | “Which parts of this historical setting are based on real events?” |
| **The craft of filmmaking** | “Why might the director keep using mirrors in this scene?” |
| **More to explore** | “What other films explore this theme? Tell me what makes them similar.” |

Choose **OpenAI, Claude, Grok or Kimi** in guided phone setup. Follow the account and API-key links, check your key, choose a model, and set a daily question limit. Your provider and model stay your choice.

**Tell it where you are in the story.** Enter the title, episode, progress and any detail the question needs. AttuneTV does not watch the video, listen to its audio or read its subtitles. Context helps guide answers; it does not guarantee accuracy or prevent every spoiler.

[Product direction and competitive landscape →](docs/positioning.md)

## Get it on your screen

**Start with your TV’s platform. Each path has its own step-by-step guide.** No coding is needed to try the hosted companion or follow the Fire TV APK guide. Samsung currently needs a computer, Developer Mode and a signed developer package.

| Your screen | Your experience | Get started |
| --- | --- | --- |
| **Fire TV / Android-based Fire TV Stick** | Cinematic Home, app organization and search. Includes the shared AI companion and guided phone pairing. | **[Fire TV setup](docs/install.md)** |
| **Samsung Tizen** | Cinematic in-app Home, favorites, app search + TV/phone companion. Remote Home still opens Smart Hub. | **[Samsung setup](docs/samsung-install.md)** |
| **Web + phone** | Explore the shared companion before installing a TV app. Open the TV page on a computer, then pair your phone. | **[Open preview](https://attunetv-samsung.vercel.app/tv) · [Connect AI](docs/ai-setup.md)** |
| **Android TV / Google TV** | Experimental APK path; physical-device compatibility still needs testing. | **[Testing guide](docs/android-tv-install.md)** |

After native installation, you can shut down the setup computer. The launcher runs on the TV; the companion uses the hosted service.

**Download the current preview:** [Android APK 0.5.4](https://github.com/thellis954/attunetv/releases/latest/download/AttuneTV.apk) · [Samsung 0.2.1 unsigned WGT](https://github.com/thellis954/attunetv/releases/latest/download/AttuneTV-Samsung-UNSIGNED.wgt) · [Guided setup ZIP](https://github.com/thellis954/attunetv/releases/latest/download/AttuneTV-Setup.zip). All include the shared companion flow and use the hosted service. No GitHub login or source build is needed. Samsung requires your own TV signing certificate; [choose your installation path](docs/setup.md).

Roku, Apple TV hardware, LG webOS and non-Android Fire TV do not yet have native packages. You can explore the separate browser/phone companion regardless of what you watch, with context entered manually; this does not add a launcher or overlay to those TVs.

<details>
<summary><strong>What works today—and what is still being verified?</strong></summary>

<a id="what-works-today"></a>

- **Fire TV Home:** tested on Insignia NS65-UQFL26 / Fire OS 8.1.6.4. Other devices need individual checks.
- **Samsung:** Home 0.2.1 installed on QN65Q65FN / Tizen 4.0, with bundled dock logos and a labeled app grid. Phone pairing/provider setup is user-confirmed; live AI answers and per-app launch behavior remain separate acceptance checks. [Device evidence](docs/device-checks/samsung-qn65q65fn.md).
- **Shared chat:** pairing, context, session isolation and conversation flows have automated coverage. Test responses establish behavior, not live model quality; real provider/device acceptance remains open.
- **Streaming overlays:** hidden in normal Fire TV builds until per-app playback, focus and dismissal checks pass. Samsung has no overlay over built-in streaming apps.

Prime Video, Netflix, Apple TV, Disney+, Hulu, HBO Max, Peacock and Paramount+ are Fire TV integration targets, not a verified overlay support list. Opening an installed app is separate from integrating with its player.

</details>

## Build the next version with us

[![Build APK](https://github.com/thellis954/attunetv/actions/workflows/build.yml/badge.svg?branch=main)](https://github.com/thellis954/attunetv/actions/workflows/build.yml) [![Companion checks](https://github.com/thellis954/attunetv/actions/workflows/samsung.yml/badge.svg?branch=main)](https://github.com/thellis954/attunetv/actions/workflows/samsung.yml) [![Public APK](https://img.shields.io/github/v/release/thellis954/attunetv?label=public%20APK&color=246878)](https://github.com/thellis954/attunetv/releases/latest) ![Status: Early preview](https://img.shields.io/badge/status-early_preview-d8ad70)

There is room here for people who care about **AI, thoughtful interfaces and making existing TVs more useful**. Improve a pairing flow, refine remote focus, test your TV, or help validate an integration.

| Work on | Start here |
| --- | --- |
| **Companion, phone UI and AI providers** | [Web/service development](samsung/README.md) · Node 24, Python 3, ES5-compatible TV client |
| **Native Home and Fire TV chat** | [Android contributor guide](CONTRIBUTING.md) · Kotlin, JDK 17, Android SDK 35 |
| **Architecture and playback integration** | [Shared chat architecture](docs/standalone-chat.md) · [Device verification](docs/standalone-chat.md#verification) |
| **Compatibility and design feedback** | [Report your model or an issue](https://github.com/thellis954/attunetv/issues/new) · Include version and screenshots, without keys or pairing codes |

```bash
git clone --branch main https://github.com/thellis954/attunetv.git
cd attunetv
```

The hosted service runs on **Vercel with Neon Postgres**. Automated companion tests use fixture responses, so contributing does not require buying AI credits. The source is public; a redistribution license has not yet been declared.

**[Contributor guide](CONTRIBUTING.md)** · **[Service development](samsung/README.md)** · **[Release process](docs/releasing.md)**

## Before you settle in

<details>
<summary><strong>Is this free? Can I use my ChatGPT subscription?</strong></summary>

The launcher is free to download and works without AI. The companion uses your own provider API key; API billing is separate from consumer chat subscriptions. Its daily question limit is not a dollar spending cap. Set provider-side budgets where available. Self-hosting can also incur hosting costs.

</details>

<details>
<summary><strong>Does it remove Amazon apps or block ads in streaming services?</strong></summary>

No. Home redirection brings AttuneTV forward when Amazon Home opens; Amazon packages remain installed. A brief Home handoff can be visible. Ad-free refers to AttuneTV’s home screen, not ads within other apps. Turn Redirect Home button off in Settings to go back, or follow the [uninstall guide](docs/install.md#go-back-or-uninstall).

</details>

<details>
<summary><strong>What about privacy?</strong></summary>

Campaign links count setup clicks by channel. The companion counts first pairing, first completed answer and a completed answer on a later UTC day per room. These aggregate counters contain no viewer identity or chat content. Voluntary setup reports on GitHub show the reporter’s public username. The Home service does not read screen content. Chat sends your questions and supplied context to your chosen provider through the hosted service. Provider keys and stored conversations are encrypted at rest; this is not end-to-end encryption from the service operator. Use Disconnect & erase to remove the room, key and sessions from the service. Provider retention policies apply separately.

Optional phone dictation uses the browser’s speech service. The separate launcher-settings page is temporary, PIN-protected local HTTP; use trusted Wi-Fi. Photos, weather and calendar feeds contact their respective providers. Never include keys, pairing credentials or private calendar URLs in bug reports.

</details>

<details>
<summary><strong>Is it open source?</strong></summary>

The code is public and contributions are welcome, but the repository currently has no declared license. Ask the maintainer before redistributing it or incorporating the code into another product.

</details>


---

[Set up your Fire TV](docs/install.md), [pair your phone](docs/ai-setup.md), or [help build AttuneTV](CONTRIBUTING.md). Star the repo to help more people discover it.

Built by [Tom Ellis](https://github.com/thellis954). Independent project; not an official Amazon, Samsung, OpenAI or streaming-service app. Product names and logos belong to their respective owners.
