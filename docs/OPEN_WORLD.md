# Planet-scale open world — long-term concept

Status: vision proposed by Dmitry on 2026-12-28. Not implemented. No affiliation with OpenAI or xAI.

Anyone could eventually select a starting location anywhere in a shared world, explore connected streets and interiors, and contribute new territories and scenarios. The goal is to explore the limits of collective human creativity with AI, whether the outcome is a game, software or a family of tools. The world does not have to be a literal replica of Earth; the initial planet is fictional and original.

## Incremental path
1. One synthetic local outpost: validate movement, room connectivity, climate and spawn points.
2. Two independently made buildings: stable coordinates, doorway connections and validation.
3. Neighborhood: load nearby tiles and interiors, unload distant assets.
4. Region/planet: federated tile namespaces, coordinate transformations, streaming LOD, independent forks and compatible contributions. Start location is chosen from existing validated content; unexplored cells are not falsely presented as implemented.

Use metre units locally, stable namespace/world/room IDs and explicit links. World data is versioned independently from rendering and game rules. Avoid arbitrary real-map redistribution; review rights, attribution and personal data if using geographic sources later. Never require planetary-scale memory or paid compute for contribution.

The Long Frost is a first original scenario; architecture tools, other game mechanics and worlds can develop separately. The OpenAI challenge is an optional milestone, not an expiry date. See [world vision](WORLD_VISION.md) and [local prototype](../demo/long-frost/README.md).
