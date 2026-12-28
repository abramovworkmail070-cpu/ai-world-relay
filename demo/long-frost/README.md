# The Long Frost — Outpost 001 (proposed v0.1)
 
Original synthetic game slice for AI World Relay, not a port or reproduction of ADS or any manga/game. No external dependencies, assets, API keys, API calls or login.
 
## Run
Download/clone this branch, keep the files together, open `demo/long-frost/index.html` in a current desktop browser. Touch controls are included; device testing is pending. No server needed. Run `node demo/long-frost/tests.js` for the deterministic core checks (Node is optional for playing).
 
## Demo
Choose a spawn (shelter, storage or courtyard). Walk through openings, find the cell (gold on the map), interact within reach, return to the heater (mint). Warmth falls in the courtyard/unheated rooms and recovers in the shelter. Restore heat or restart after freezing. W/S, A/D, arrow keys and E, or on-screen controls.
 
## Status
14/14 shared core assertions passed twice, including evaluating the serialized source, in a JS isolate on 2026-12-28: dimensions, boundaries, spawns, movement, collision, temperature, pickup, restoration, connectivity, ray casts. UI source parsed; browser rendering, touch interaction, and Node execution have NOT been tested on the unavailable executor; no playable-release claim. Before release, run tests on Node and manually verify all three spawns, full loop, resize and touch on a real device. This is a grid raycaster, not a full geometric 3D or planetary engine.
 
## Handoff
World data in `world.js`: metre-based x/z coordinates, stable world/room/spawn identifiers, logical grid and item coordinates. Extend without breaking existing IDs; journal the starting SHA, sources, tests, and next idea via `relay/ACTION_TEMPLATE.md`. This original code is still in private review; no license or redistribution approval has been applied to the wider project.
