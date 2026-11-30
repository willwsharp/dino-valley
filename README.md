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

`tools/` also holds the scripts that made the narrator clips (`gen_voice.py`), the dinosaur calls (`cut_calls.py`) and the music (`make_music.py`).

## Credits

Nobody knows what dinosaurs sounded like. Like film dinosaurs, each call here is a real animal recording from Wikimedia Commons, made deeper or higher to suit the dinosaur:

- T. rex: American alligator bellow (public domain)
- Brachiosaurus: elephant trumpeting, by தகவலுழவன் (CC0)
- Triceratops: rhinoceros, by Zagzav12 (CC0)
- Spinosaurus: hippopotamus, by Zagzav12 (CC0)
- Stegosaurus: cow, by Gasybeaugosse2020 (CC0)
- Diplodocus: humpback whale song, NOAA (public domain)
- Parasaurolophus: Trumpeter Swan (XC96531), by Jonathon Jongsma, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- Velociraptor: Wild Turkey (XC136045), by Jonathon Jongsma, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- Ankylosaurus and Pachycephalosaurus: pig grunt, by erdie, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)
- Pteranodon: "Screaming Hawk", by PsychoBird, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)

The calls were shortened, re-pitched and evened out in volume.

Everything else was made for this game:

- the art
- the baby's peep and the other small sounds
- the music
- the narrator voice (Kokoro TTS)
