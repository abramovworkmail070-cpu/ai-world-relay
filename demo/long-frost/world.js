/* Original synthetic map; no real-world or client data. */
(function(root){ const world={
  "id": "relay:synthetic:outpost-001",
  "version": 1,
  "units": "metres",
  "cellSize": 1,
  "origin": {
    "x": 0,
    "z": 0
  },
  "grid": [
    "################",
    "#..............#",
    "#.############.#",
    "#.#....#.....#.#",
    "#.#....#.....#.#",
    "#.#..........#.#",
    "#.#....#.....#.#",
    "#.###.####.###.#",
    "#..............#",
    "#..............#",
    "#..............#",
    "################"
  ],
  "rooms": [
    {
      "id": "shelter",
      "x": 3,
      "z": 3,
      "width": 4,
      "depth": 4,
      "climate": "warm"
    },
    {
      "id": "storage",
      "x": 8,
      "z": 3,
      "width": 5,
      "depth": 4,
      "climate": "cold"
    }
  ],
  "spawns": [
    {
      "id": "shelter",
      "label": "Heated shelter",
      "x": 4.5,
      "z": 5.5,
      "a": 0
    },
    {
      "id": "storage",
      "label": "Storage",
      "x": 10.5,
      "z": 5.5,
      "a": 3.141592653589793
    },
    {
      "id": "courtyard",
      "label": "Courtyard",
      "x": 8.5,
      "z": 9.5,
      "a": -1.5707963267948966
    }
  ],
  "items": {
    "cell": {
      "x": 10.5,
      "z": 4.5
    },
    "heater": {
      "x": 4.5,
      "z": 3.5
    }
  }
}; if(typeof module==="object"&&module.exports)module.exports=world; else root.RelayWorld=world; })(globalThis);
