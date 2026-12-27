<p align="center"><sub>BARROS SPATIAL &nbsp; / &nbsp; CAT ADVENTURE</sub></p>
<h1 align="center">Frontier Ground</h1>
<p align="center"><strong>A playground from a few inches above the grass.</strong></p>
<p align="center"><a href="https://barros-frontier-ground.netlify.app/"><img src="docs/badges/launch.svg" alt="Play in browser"></a> &nbsp; <a href="https://apotheosys1982.github.io/frontier-ground/watch.html"><img src="docs/badges/watch.svg" alt="Watch 40 seconds"></a> &nbsp; <a href="https://github.com/Apotheosys1982/frontier-ground/raw/refs/heads/main/docs/index.html"><img src="docs/badges/download.svg" alt="Download 4.31 MB"></a></p>

[![Frontier Ground title screen with the hillside house](docs/cover.jpg)](https://barros-frontier-ground.netlify.app/)

Pick a silver or orange tabby, race across the lawn and climb the tower. Follow the stairs to the roof for the long way into the pool. Give the controls a rest and watch your cat discover a ball of yarn.

<table><tr><td width="33%"><img src="docs/one.jpg" alt="Playground slide"><br><sub>Playground slide</sub></td><td width="33%"><img src="docs/two.jpg" alt="Rooftop flume"><br><sub>Rooftop flume</sub></td><td width="33%"><img src="docs/three.jpg" alt="Pool landing"><br><sub>Pool landing</sub></td></tr></table>

**Website update** · Share the live link for a scene preview or use Add to Home Screen to save its icon. To rebuild the Netlify edition, run `python3 build-site.py` with Python 3.10 or newer in a fresh checkout. Publish only `site-dist/`. The downloadable edition in `docs/` is unchanged.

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

This showcase contains the playable build, in-engine captures and an edited walkthrough. [File checksums](SHA256SUMS) · [Third-party notices](THIRD-PARTY.txt) · [ShieldCN badges](docs/badges/sources.txt)

---

**More from BARROS Spatial** &nbsp; [Aether Observatory — Ascendant](https://github.com/Apotheosys1982/aether-observatory) · [Solace — Arroyo](https://github.com/Apotheosys1982/solace-arroyo) · [WHITEOUT — Beyond the Ridge](https://github.com/Apotheosys1982/whiteout-beyond-the-ridge)

## Public presentation

[Open Frontier Ground](https://barros-frontier-ground.netlify.app/) · [Install identity and release notes](presentation/RELEASE.md)

[![Public preview for Frontier Ground](presentation/files/barros-card-8443f241a5.jpg)](https://barros-frontier-ground.netlify.app/)
