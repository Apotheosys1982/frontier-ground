# Frontier Ground · F02 · Willowbank and Harbor Racing

[Play on Netlify](https://barros-frontier-ground.netlify.app/) · [GitHub Pages](https://apotheosys1982.github.io/frontier-ground/) · [Controls](README.md#harbor-racing-is-live) · [Runtime checks](qa/verify-race.mjs)

![Forward-only input runs wide](docs/harbor.jpg)

## Identify the build

| Item | Value |
|---|---|
| Published game | [docs/index.html](docs/index.html) · 6,108,161 bytes |
| SHA-256 of the game | `26c9f273bef1d6bfe33adf320b1564558fd27958ba8fd67f95e54922acb92143` |
| Course | `harbor/manual-s-bend-v1` · three laps · 12 directional gates per lap |
| Previous public release | [164e1df](https://github.com/Apotheosys1982/frontier-ground/tree/164e1df489c2f1a97fe0d4e14dfd6a015acfec11) · 4,459,204 bytes |

F02 adds the walkable Willowbank spur, furnished cottage, revised terrain, pier supports, water response and persistent room inventory. The manual race keeps the previous course and saved times. The original 40-second playground video predates this work.

## Reproduce the release

Use a fresh checkout of the commit under review. Record its full ID. Use Python 3.10+ and a SHA-256 checker.

```sh
git rev-parse HEAD
shasum -a 256 -c SHA256SUMS
python3 build-site.py
python3 qa/verify-release.py
python3 qa/verify-release.py --live
```

On Linux, `sha256sum -c SHA256SUMS` also works. The build creates a fresh `site-dist/` and refuses to overwrite an existing one. The checksum list covers tracked files except itself. The last check reads the public Netlify loader, fetches both chunks in order, expands them and compares the entire payload with the checked-out game. The loader includes installation metadata and hosting markup, so its HTML has a different digest. A later release can legitimately differ from an old checkout. Use the offline check for historical review.

## Exercise real controls

Use Node 22, desktop Chrome with hardware-accelerated WebGL 2 and an idle foreground machine. The test uses isolated browser contexts. It never opens your normal browser profile. Only the review script needs Playwright.

```sh
npm install --no-save --no-package-lock --ignore-scripts playwright-core@1.65.2
node qa/verify-race.mjs offline
node qa/verify-race.mjs live
node qa/verify-race.mjs pages
node qa/verify-cottage.mjs offline
node qa/verify-cottage.mjs live
node qa/verify-cottage.mjs pages
```

Each command exits nonzero on an assertion failure. Record the target, browser version, console output and any timeout. The test reads the public WorldShell snapshot and sends keyboard or touch events. Only the test driver knows how to steer toward the course coordinates. It lives outside both playable builds. A slow machine can cause this real-time driver to miss a gate.

| Check | Expected observation |
|---|---|
| Touch emulation, 844 × 390 | Walk to Rusty, decline and re-enter. Gas alone keeps initial heading. Steering changes it. Brake reduces speed. Boost activates. Reset imposes a delay. Pause freezes time, retry resets it, exit restores exploration and pays nothing. |
| Desktop, 1152 × 720 | Hold W without steering. Pressing the old H shortcut must not enable steering. After six race seconds the boat has crossed only gate one, left the course and earned nothing. |
| Retry with steering | The test sends left and right inputs, uses boost and finishes with 36 accepted crossings. |
| Save and reload | Seed 50 tokens and an old 33.69-second result in the disposable context. Win, display the lantern twice, exit and reload. Expect 100 tokens, one placed lantern, the old time and a separate manual best. |

## Review the connected route

[The cottage test](qa/verify-cottage.mjs) selects first person and uses keyboard movement and camera drags from spawn without fast travel. A new player must see a locked lantern. Place a vase, reload, verify exactly one saved instance, walk back inside, move it and put it away. The race test above and this test use different clean profiles.

For the full loop, follow the Lakeside signs from spawn, pass Willowbank and walk to Rusty. Race, return to the pier, walk back to the cottage and open the collection indoors. Place the newly earned lantern at Window and reload the same URL. Check that the lamp remains and the award has not been duplicated.

![Lantern restored next to the window](docs/lantern.jpg)

## Measured scope

An automated local keyboard run crossed all 36 gates, used three boosts and finished first in 53.91 game seconds. It restored the avatar and camera at the pier and verified lantern placement, reload, movement and removal. Holding forward alone left the route after the first gate.

Short local Chrome 159 tests at 1100 × 690 Balanced daylight on Apple A18 Pro gave about 60 FPS on both versions. A separate capture-free 47-second race sample per build measured 59.896 FPS on F02 and 59.960 on the prior release. Both had a 16.8 ms P99. End-of-segment JS heap was 154.0 versus 107.7 MiB. This does not establish sustained thermal performance or physical iPhone support.

The game uses its existing static batching for the cottage. Four fixed-frame comparisons with batching disabled changed 42–175 RGB pixels per 960 × 600 frame. Exact visual equivalence failed. The separate G08 path requires a dedicated target and did not activate. Flight edge coverage, all-mode progression, unrestricted furniture placement and hardware mobile testing remain open.

## Manual spot checks

1. Choose **Play → Outings → Harbor Racing · Lakeside**, walk down the pier and challenge Rusty. Try Beginner first.
2. Run wide at the S-bend. Check that rough water cancels active boost and skipping a gate does not award the next one. Circle back through the missed gate in the forward direction.
3. Use **R** once. Rusty should continue during the two-second delay. Check the **Boost** meter after four more gates.
4. Finish, display the lantern, return to the pier and reload on the same origin. Check **Outings → Decorate the villa**. A session-only notice means browser storage is unavailable.

## Release boundaries

GitHub Pages serves `docs/` on main. Netlify uses a separate manual deployment of only `site-dist/`. A local rebuild changes neither public copy automatically. Recheck both after each authorized update. The public files let reviewers reproduce packaging and gameplay. Recompiling the game itself requires the private authoring project.
