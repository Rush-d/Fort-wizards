# Fort Wizards source

This folder makes the game. The finished game is `../index.html`, one file with everything inside.

To build it (needs Node):

    npm ci
    npm run build

That writes a new `../index.html`. Before replacing it, copy the old one to `../older/fort-wizards-<version>.html`, and change the version number in the title in `game/index.html`.

## Where things are, in `game/`

- `index.html`: the page, menus, buttons and styles
- `main.js`: the game loop, player, camera, controls, nights, shop and multiplayer messages
- `castle.js`, `builder.js`, `rooms.js`: buildings, building mode, lights inside
- `things.js`, `kit.js`: furniture, building pieces and how they are painted
- `guns.js`: magic cannons and their mounts
- `spells13.js`: the spell list, quick spells, beams and cannon shots. `spells12.js` has the six big spells, `spells9.js` the duck, disco ball, hammer and boulder. `magic.js`, `power.js` and `arts.js` are what they build on
- `fx.js`, `marks.js`: particles, and scorch or frost left on the ground
- `foes.js`, `rig.js`, `siege.js`: monsters, bodies, catapults and kegs
- `engine.js`, `woods.js`, `tiles.js`, `look.js`, `sky.js`: the world, trees, grass, shadows and sky
- `life.js`, `timber.js`, `reel.js`, `mounts.js`, `toy.js`: garden, falling trees, fishing, flying animals, toys
- `save.js`, `net.js`: saved forts and playing together
- `wardrobe.js`: every head, hairstyle, robe, cape, hat and staff, and their colours. `dressing.js`: the signpost and the dressing room
- `snd.js`, `lab.js`: sounds and voices

Saved forts use the `fw6:` keys in the browser. Keep those names, or players lose their forts. `S.hv` is the room height version (3 now); older forts are converted when they load.

`../play.html` only sends old links on to the game, keeping the four-letter join code. The build does not touch it.
