# El Pollo Loco

A 2D platformer in development, built with vanilla JavaScript and HTML5 Canvas.

## Run locally

Open [index.html](./index.html) in a desktop browser and click **Start Game**. No installation or build step is required.

| Key | Action |
| --- | --- |
| ← / → | Move left or right |
| Space | Jump |

## How it works

The [world](./classes/world.class.js) draws the scene and tracks the player with a camera that stops at the level boundaries. The [character](./classes/character.class.js) selects jump frames based on vertical speed and falls asleep after a period of inactivity.

The [level definition](./levels/level1.js) sets up the scenery and objects for the first level.
