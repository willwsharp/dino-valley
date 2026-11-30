# Dino Valley

A calm window into a paper cut-out dinosaur valley, made for young kids. Dinosaurs wander in one or two at a time, do their own thing, and wander off again. Tap one to hear its name and a fact.

**Play:** https://willwsharp.github.io/dino-valley/

## What happens

- **12 dinosaurs**, each with something it likes to do:
  - the T. rex stomps in and yawns
  - the Triceratops drinks at the lake
  - the Stegosaurus munches plants
  - the Brachiosaurus eats from the treetops
  - the Ankylosaurus naps
  - the Parasaurolophus honks
  - the Pteranodon swoops down for a fish
  - the Velociraptor looks around and hops
  - the Spinosaurus goes fishing
  - the Diplodocus strolls past
  - the Pachycephalosaurus bonks
  - a baby dinosaur hatches from an egg
- **Day and night**, 5 minutes each. The sun and moon cross the sky. At night the stars and fireflies come out.
- **Now and then a rain shower**, with a rainbow after it.
- **Tap a dinosaur:** it makes its sound, does a special move, and the narrator says its name and a fact.
- **Tap the grass** to grow a flower, or tap the lake to make ripples.
- **Every dinosaur visits before any comes back.**
- **Soft music** plays on repeat. It starts with the first tap.

## Install on an iPad or phone

- **iPad or iPhone (Safari or Chrome):** open the link, tap **Share**, then **Add to Home Screen**.
- **Android (Chrome):** open the link, tap **⋮**, then **Add to home screen**.

After the first visit it works offline. Each time it opens, it checks for a newer version. The version number is in small text in the bottom-right corner.

## Making changes

Run `python tools/build.py` before committing. It updates the version number and the offline file list.

`tools/` also holds the scripts that made the narrator clips (`gen_voice.py`) and the music (`make_music.py`). All the art, sounds and music were made for this game.
