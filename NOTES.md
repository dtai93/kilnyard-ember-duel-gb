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
