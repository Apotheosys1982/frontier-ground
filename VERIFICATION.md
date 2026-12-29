# Frontier Ground · manual Harbor Racing

[Play on Netlify](https://barros-frontier-ground.netlify.app/) · [GitHub Pages](https://apotheosys1982.github.io/frontier-ground/) · [Controls](README.md#harbor-racing-is-live) · [Runtime checks](qa/verify-race.mjs)

![Race near the second gate](docs/harbor.jpg)

## Identify the build

| Item | Value |
|---|---|
| Published game | [docs/index.html](docs/index.html) · 4,459,204 bytes |
| SHA-256 of the game | `304f3072963c6261ffcab99f89912a51daa87b174d950a6515c0f8aaac9d7fb3` |
| Course | `harbor/manual-s-bend-v1` · three laps · 12 directional gates per lap |
| Netlify deployment | [6b32f8469294677a8200d26b](https://6b32f8469294677a8200d26b--barros-frontier-ground.netlify.app/) |
| Previous GitHub distribution | [c0fca4d](https://github.com/Apotheosys1982/frontier-ground/tree/c0fca4dc2cca7e848e227e18a21e5f530ba6be8a) · 4,310,756 bytes |

The previous public distribution predates Lakeside. This export includes the lake, pier, rival, Outings menu and manual RC course. The older assisted time category is separate from the new manual records. The existing 40-second video covers the original playground. The image above is a capture of this racing build.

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
```

Each command exits nonzero on an assertion failure. Record the target, browser version, console output and any timeout. The test reads the public WorldShell snapshot and sends keyboard or touch events. Only the test driver knows how to steer toward the course coordinates. It lives outside both playable builds. A slow machine can cause this real-time driver to miss a gate.

| Check | Expected observation |
|---|---|
| Touch emulation, 844 × 390 | Walk to Rusty, decline and re-enter. Gas alone keeps initial heading. Steering changes it. Brake reduces speed. Boost activates. Reset imposes a delay. Pause freezes time, retry resets it, exit restores exploration and pays nothing. |
| Desktop, 1152 × 720 | Hold W without steering. Pressing the old H shortcut must not enable steering. After six race seconds the boat has crossed only gate one, left the course and earned nothing. |
| Retry with steering | The test sends left and right inputs, uses boost and finishes with 36 accepted crossings. |
| Save and reload | Seed 50 tokens and an old 33.69-second result in the disposable context. Win, display the lantern twice, exit and reload. Expect 100 tokens, one placed lantern, the old time and a separate manual best. |

**Publication checks** · Chrome 159.0.8154.113 passed the desktop and touch cases on the offline file and live Netlify site. The automated races finished in 51.11 s offline and 53.98 s live. These are race-clock results. They provide no frame-rate or hardware qualification. Netlify payload comparison, the Surface v0.1.0 presentation checks and five negative controls passed. Physical phone behavior remains unverified.

## Manual spot checks

1. Choose **Play → Outings → Harbor Racing · Lakeside**, walk down the pier and challenge Rusty. Try Beginner first.
2. Run wide at the S-bend. Check that rough water cancels active boost and skipping a gate does not award the next one. Circle back through the missed gate in the forward direction.
3. Use **R** once. Rusty should continue during the two-second delay. Check the **Boost** meter after four more gates.
4. Finish, display the lantern, return to the pier and reload on the same origin. Check **Outings → Decorate the villa**. A session-only notice means browser storage is unavailable.

## Release boundaries

GitHub Pages serves `docs/` on main. Netlify uses a separate manual deployment of only `site-dist/`. A local rebuild changes neither public copy automatically. Recheck both after each authorized update. The public files let reviewers reproduce packaging and gameplay. Recompiling the game itself requires the private authoring project.
