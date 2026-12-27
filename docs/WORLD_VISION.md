# World vision — one room to an entire city

Status: proposed concept and design direction, not implemented gameplay.

## Shared world engine

The central experiment is a spatial representation that can be composed at multiple scales: room → apartment → floor → building → block → city. The same coherent geometry should support both practical architectural sketches and fictional interactive worlds. Prefer original synthetic inputs, local/free tools when feasible, clearly recorded dependencies and reproducible outputs.

- **Geometry:** rooms, walls, openings, furniture, coordinates and dimensions.
- **Connectivity:** doors, stairs, floors, entrance and exit graphs; a navigable route between connected spaces.
- **Composition:** repeatable building modules with consistent transforms, identifiers and coordinate systems.
- **Scale:** stream nearby interiors and distant visual representations, instead of assuming everything fits in memory.

These are proposed requirements, not verified existing features.

## Original game scenario — The Long Frost (working title)

Imagine a fictional modern city after a sustained global freeze. Start in one apartment. Explore neighboring rooms, stairwells, utility areas, shops and streets. Decide how to turn available space into an insulated refuge, manage warmth, food, water, energy and time, and help other survivors. Buildings should have coherent explorable layouts rather than decorative inaccessible facades.

The initial vertical slice is intentionally small: one building, one safe shelter, a navigable route from the shelter to the street, a cold-versus-warm zone mechanic, and a simple resource loop. Later iterations might add additional buildings, weather, procedural neighborhoods and richer simulation. No commercial assets, manga characters, plots, or other protected content are required.

## Relay handoff

The first contributor-friendly milestones should be:
1. Reproduce an original synthetic apartment and document the run.
2. Establish validated spatial connectivity and an indoor walkable demo.
3. Connect two floors with a stairwell and one exterior entrance.
4. Prototype a simple cold-weather survival loop in the same scene.
5. Compose two independently produced buildings on a shared street.

Every contribution should link its starting commit, state its limits and provide test evidence and provenance. The game scenario is optional; the engine's architecture-oriented use case remains valid independently.

## Visual concept

Any campaign imagery is aspirational concept art, not proof of implemented features or an in-engine screenshot.

#AIWorldRelay
