Phase 1 foundation:
- Added an original, offline canvas kiln-yard arena with four distinct fighter palettes and silhouettes.
- Added fixed 60 Hz stepping, seeded visual randomness, and scripted deterministic screenshot scenes.
- Added two-player keyboard mappings, a four-frame action buffer, core movement, guarding, and hit reactions.
- Added move frame data, hitbox checks, chip blocks, counter hits, hit-stop, pushback, and READ gain.
- Added best-of-three round timing, health/frame-data HUD, controls, combat pops, and training hitboxes.
- Added deterministic CPU Easy/Normal/Hard modes, Enter pause, C difficulty cycling, and F1 training toggle.
- Captured and inspected the cover, block, KO, and fighter-select JPEG renders.
- Next: add character-specific move sets, match report, audio, dash/throw tech, and an interactive fighter-select screen.

Phase 2 depth and original features:
- Added character-tuned move frame data, MIRA's moving glaze projectile, OGG's one-hit heavy armor, TAMBO's command grab, and throw-tech.
- Matchups: VESNA owns long lanes but gives up recovery; OGG wins close scrambles but must enter safely; MIRA kites with a projectile and excels at movement; TAMBO threatens a high-damage grab but is slow and short-ranged.
- Added three CPU response tiers, repeated-low reads and hard anti-air challenges; P2 mode is selectable from the menu and cycles with C while paused.
- Added live colored reach arcs and metric labels, block/punish/armor/tech cues, segmented startup-active-recovery strips, and READ-funded Ember Break.
- Added title and clickable fighter select screens, move reach bars, training details, match statistics, and recorded health-over-time report graph.
- Refreshed and visually inspected the four deterministic 1280x800 screenshots; corrected range labels and seeded the KO report health history.
- Validated JavaScript syntax and generated the dossier output; next run should refresh the output copy after final screenshot captures.
- Phase 3: deepened the kiln yard with layered rooflines, brick detail, pottery racks, animated smoke, lantern flicker, and drifting embers.
- Enlarged and refined fighter poses with clearer outlines, two-tone shading, face details, guard/crouch/attack silhouettes, and hit reactions.
- Added gesture-unlocked WebAudio percussion and synthesized hit, block, round, and KO cues; heavy hits shake the view and counters add freeze frames.
- Improved impact streaks and block-shield sparks; kept the KO judge scene in the live arena with a visible 2-1 score and empty health bar.
- Recaptured and inspected all four 1280x800 JPEGs; the current KO framing preserves both fighters and the match result.
- Verified game JavaScript syntax and ran main.ts twice; dossier.json SHA-256 matched and output contained the game and all four screenshots.
- Phase 4: moved the combo callout clear of both fighters and raised the KO result card above the hit; refreshed all four deterministic screenshots.
- Cover: two distinct fighters, health bars, reach arc, counter spark, and combo are obvious, but small frame-strip details soften at thumbnail size.
- Block: both fighters, health, blue shield, chip, reach, and training boxes read clearly, though training-history text is tiny in the contact sheet.
- KO: the empty health bar, K.O., and MIRA WINS 2-1 are unmistakable with both fighters present, but the result banner still occupies much of the upper arena.
- Select: four distinct silhouettes, names, reach bars, and stats are clear, while fine move labels become hard to read when reduced.
- Ran main.ts twice with matching dossier hashes; verified four output JPEGs at 1280x800, each below 256 KiB, plus output game/index.html.
