<p align="center"><sub>BARROS SPATIAL &nbsp; / &nbsp; CAT ADVENTURE</sub></p>
<h1 align="center">Frontier Ground</h1>
<p align="center"><strong>A playground from a few inches above the grass.</strong></p>
<p align="center"><a href="https://barros-frontier-ground.netlify.app/"><img src="docs/badges/launch.svg" alt="Play in browser"></a> &nbsp; <a href="https://apotheosys1982.github.io/frontier-ground/watch.html"><img src="docs/badges/watch.svg" alt="Watch 40 seconds"></a> &nbsp; <a href="https://github.com/Apotheosys1982/frontier-ground/raw/refs/heads/main/docs/index.html"><img src="docs/badges/download.svg" alt="Download 6.11 MB"></a></p>

[![Frontier Ground title screen with the hillside house](docs/cover.jpg)](https://barros-frontier-ground.netlify.app/)

Pick a silver or orange tabby, race across the lawn and climb the tower. Follow the stairs to the roof for the long way into the pool. Give the controls a rest and watch your cat discover a ball of yarn.

<table><tr><td width="33%"><img src="docs/one.jpg" alt="Playground slide"><br><sub>Playground slide</sub></td><td width="33%"><img src="docs/two.jpg" alt="Rooftop flume"><br><sub>Rooftop flume</sub></td><td width="33%"><img src="docs/three.jpg" alt="Pool landing"><br><sub>Pool landing</sub></td></tr></table>

## Willowbank Cottage and the Lakeside trail · F02

![The trail from the playground past Willowbank Cottage](docs/willowbank.jpg)

Choose **Play** and look to the right of the starting lawn for the Lakeside signs. Walk down the gold trail and take the side path to the green-roofed cottage. Approach the sliding doors straight on. Continue down the main trail to meet Rusty at the pier.

Inside the cottage, press **E** to furnish the room. Choose a floor pillow, clay vase or rubber fig, pick **Window**, **Hearth** or **Bedside**, then choose **Place here**. Select the item again to move it or put it away. Finish a Harbor race to unlock the lantern.

![The Harbor lantern by the window after a reload](docs/lantern.jpg)

Open **Outings → My collection** to check what you own. Placement is limited to three spots. Keep using the same browser profile and address to retain local progress. The offline game, GitHub Pages and Netlify each use separate storage.

## Harbor Racing is live

[Play Frontier Ground](https://barros-frontier-ground.netlify.app/) and choose **Play → Outings → Harbor Racing · Lakeside**. Walk down the wooden pier to Rusty, use the interaction prompt and pick **Beginner**, **Club** or **Pro**.

[![Missing a turn under throttle during Harbor Racing](docs/harbor.jpg)](https://barros-frontier-ground.netlify.app/)

You steer every turn. Chase Rusty through **12 gates per lap for three laps**. Aim between the mint buoys and brake before the S-bend. A late turn can send you into rough water. The gate stays open until you cross it in the right direction.

| Race action | Keyboard | On screen |
|---|---|---|
| Accelerate or brake | W / S or ↑ / ↓ | Gas / Brake |
| Steer | A / D or ← / → | Left / Right |
| Boost | Space or Shift | ⚡ Boost |
| Return to the last gate | R | Reset +2s |
| Pause, retry or leave | P or Esc | Pause |

Save boost for a straight. Four gates refill it. If you miss a gate, circle back or take the two-second reset penalty while Rusty keeps racing.

Finish first for **50 tokens** or second for **20**. Either finish unlocks the Harbor lantern. Choose **Display lantern in villa** and visit **Outings → Decorate the villa**. Records and rewards stay in this browser on this site when storage is available. The offline file and other hosts have separate saves.

**Already playing?** Reload an open tab or download a fresh offline copy. Look for **My collection** in Outings to identify F02. [Release notes and repeatable checks for reviewers](VERIFICATION.md)

## First steps

| | Controls |
|---|---|
| Begin | Choose a coat and press **Play**. Use **Tour the map** for a view from above. |
| Explore | Move with **W A S D**. Use **Space** to jump and **E** at an interaction prompt. |
| Change the view | Press **V** to cycle cameras. Open **M → Game** to visit Cat Park. |

## Inside the build

The cat, house and water share a 3D scene. The third-person camera follows a climb, switches perspective for a ride and gives control back when the cat lands.

**WorldForge** · WebGL 2 · Single-file HTML · [Walkthrough MP4](https://apotheosys1982.github.io/frontier-ground/walkthrough.mp4)

For offline use, [download the HTML file](https://github.com/Apotheosys1982/frontier-ground/raw/refs/heads/main/docs/index.html) and open it in desktop Chrome with hardware acceleration enabled. If GitHub shows a file preview, choose **Download raw file**. No local server or package installation is needed.

This showcase contains the playable build, in-engine captures and an edited walkthrough of the original playground. The video predates Harbor Racing. [File checksums](SHA256SUMS) · [Third-party notices](THIRD-PARTY.txt) · [ShieldCN badges](docs/badges/sources.txt)

---

**More from BARROS Spatial** &nbsp; [Aether Observatory — Ascendant](https://github.com/Apotheosys1982/aether-observatory) · [Solace — Arroyo](https://github.com/Apotheosys1982/solace-arroyo) · [WHITEOUT — Beyond the Ridge](https://github.com/Apotheosys1982/whiteout-beyond-the-ridge)

## Release verification

The public repository ships the single-file game, Netlify packaging and review tests. The modular authoring project stays private. [Rebuild and test this release](VERIFICATION.md) · [Race checks](qa/verify-race.mjs) · [Verify hosted game bytes](qa/verify-release.py)

## Public presentation

[Open Frontier Ground](https://barros-frontier-ground.netlify.app/) · [Install identity and release notes](presentation/RELEASE.md)

[![Public preview for Frontier Ground](presentation/files/barros-card-8443f241a5.jpg)](https://barros-frontier-ground.netlify.app/)
