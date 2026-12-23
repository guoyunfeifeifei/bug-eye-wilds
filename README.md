# 微观原野 · A Bug's-Eye Wild

> 把身高借给一只甲虫，让一片叶子成为整个世界的尺度。

**Live site → [guoyunfeifeifei.github.io/bug-eye-wilds](https://guoyunfeifeifei.github.io/bug-eye-wilds/)**

This repository hosts the production build of *Bug's-Eye Wild* — a fully procedural, real-time 3D field and forest world seen from the point of view of a 7 mm beetle. No external models, textures or audio files: geometry, albedo/normal/alpha atlases, skies, depth of field, particles and ambience are generated in the browser.

![Cover](og-cover.jpg)

## The five-chapter tour (1:58, looping)

1. **Dew at Dawn** — clover, dew close-ups, mossy pebble, seven-spot ladybug, early meadow bokeh.
2. **The Leaf, Magnified** — a 15.2 cm leaf with 9 lateral vein pairs, two warped-Voronoi vein networks, seven ragged insect holes with brown callus rims, 3,100 instanced trichomes, nine hero dew drops + micro beads, ladybug and aphid colony.
3. **Sea of Grass** — grass tunnel, five ants crossing a dry leaf, oxeye daisy, poppy, dandelion and honeybees, monarch, 96-seed dandelion clock.
4. **Cathedral of Moss** — honey mushrooms with 132 radial gills, an 18-spoke / 11-ring orb web with 170 dew beads, a mossy 4.95 m log with garden snail, bracket fungi, blue morpho, giant trunks and backlit ferns.
5. **Firefly Nocturne** — moonlit caps and gills, 212 fireflies (112 near + 95 far point sprites + 5 hero fireflies with two moving point lights), night-dew web.

## Controls

- Click **俯身，进入草丛** to enter and start the looping tour.
- Drag to look around, wheel to zoom, double-click / `R` to reset.
- `←` / `→` chapters, `Space` pause/resume, `L` labels, `M` procedural ambience, `F` fullscreen, `H` hide UI.
- Chapter rail, clickable chapter markers and a scrubbable 1:58 timeline.
- Dedicated layouts for desktop, 1024 px laptops, portrait phones and landscape phones.

## Technical notes

- Renderer: Three.js r170, WebGL 2, `EffectComposer` with MSAA 4× HalfFloat targets.
- Optics: custom foreground-only `MacroDofPass` — only fragments closer than the focal plane get a circle of confusion (40-tap golden-angle gather, interleaved-gradient noise, highlight weighting); everything at or beyond focus (midground, distant meadow, forest edge, canopy, sky, stars) has a zero blur radius and stays pixel-sharp. Plus UnrealBloom, OutputPass (ACES Filmic + sRGB), custom film pass (CA, vignette, grain, split-tone, tint).
- Five grading palettes drive procedural sky/clouds/stars, lights, aerial-perspective fog, PMREM environment maps, exposure, bloom, foreground DOF aperture and film grade. Distant scenery is never blurred; 1024² fine-leaf canopy atlases, understory shrubs and crisper bark keep the now-sharp background readable.
- Fully procedural audio: filtered wind, synthesized birds, crickets and a low drone pad.
- Type: Noto Serif SC, Manrope and Cormorant Garamond via `@fontsource` (SIL OFL 1.1), bundled offline.
- Deterministic still URLs: `?chapter=leaf&p=0.43&t=10.75&freeze=1&skipintro=1&dpr=1&adaptive=0`; `window.__app.seek(chapter, p, t)`, `seekFrame(frame, fps)`, `state()`, `probe(name)`.
- First load generates assets in-browser (roughly 8–14 s depending on CPU) behind a staged loader; the renderer lowers DPR once on slow machines.

This repo is a build-only publishing repo: `index.html`, `assets/`, `og-cover.jpg`. Pages serves from `main` branch root.

## Notes

- "Photoreal-leaning" means photographic lighting, optics and dense procedural detail; a few sizes are deliberately exaggerated for bug-scale readability and copy numbers match generated counts. Frame edges can show slight foreground softness, but the background and all distant scenery stay sharp by design.
- Verified in Edge/ANGLE on Windows: build passes; entry, chapter switches, pause/resume, look drag, reset, wheel zoom, labels, sound, cross-chapter timeline scrubbing, keyboard chapter change and UI hide/show; no console errors or 404s.
