# Make each dinosaur's call from a real animal recording, the way film dinosaurs are made:
# take the loudest stretch, lower or raise its pitch to suit the dinosaur, fade the ends, even out loudness.
# usage: python cut_calls.py <folder with the downloaded recordings> <out audio folder>
import sys, os, glob, numpy as np, soundfile as sf, lameenc
src_dir, out_dir = sys.argv[1], sys.argv[2]
SR = 24000
# dinosaur: (recording, seconds heard, speed: below 1 is deeper and slower, above 1 is higher and quicker)
CALLS = {
    "trex":               ("alligator", 2.0, .80),
    "spinosaurus":        ("hippo",     1.6, .90),
    "triceratops":        ("rhino",     1.4, .90),
    "stegosaurus":        ("cow",       1.6, .78),
    "brachiosaurus":      ("elephant",  2.0, .55),
    "diplodocus":         ("humpback",  2.2, .80),
    "parasaurolophus":    ("swan",      1.4, .65),
    "ankylosaurus":       ("pig",       1.0, .70),
    "pteranodon":         ("hawk",      1.2, .90),
    "velociraptor":       ("turkey",    1.0, 1.35),
    "pachycephalosaurus": ("pig",       .6, 1.15),
}
def load(name):
    path = next(iter(glob.glob(os.path.join(src_dir, name + '.*'))))
    a, sr = sf.read(path, always_2d=True, dtype='float32')
    a = a.mean(axis=1)
    if sr != SR:
        a = np.interp(np.linspace(0, len(a) - 1, int(len(a) * SR / sr)), np.arange(len(a)), a).astype(np.float32)
    return a - a.mean()
for key, (name, secs, speed) in CALLS.items():
    a = load(name)
    win = int(secs * speed * SR)            # this much of the recording, played back at `speed`, lasts `secs`
    if len(a) > win:
        hop = SR // 20
        cs = np.concatenate([[0.0], np.cumsum(a.astype(np.float64) ** 2)])
        starts = np.arange(0, len(a) - win, hop)
        s = int(starts[int(np.argmax(cs[starts + win] - cs[starts]))])
        a = a[s:s + win]
    # change speed and pitch together (like playing a record slower or faster)
    n = int(len(a) / speed)
    a = np.interp(np.linspace(0, len(a) - 1, n), np.arange(len(a)), a).astype(np.float32)
    f = int(.03 * SR); a[:f] *= np.linspace(0, 1, f); a[-f * 4:] *= np.linspace(1, 0, f * 4)
    a = a / (np.sqrt((a ** 2).mean()) + 1e-9) * .16          # every call about equally loud
    a = np.clip(a, -.95, .95)
    enc = lameenc.Encoder(); enc.set_bit_rate(64); enc.set_in_sample_rate(SR); enc.set_channels(1); enc.set_quality(2)
    data = enc.encode((a * 32767).astype(np.int16).tobytes()) + enc.flush()
    open(os.path.join(out_dir, f"call_{key}.mp3"), "wb").write(data)
    print(f"{key:20} {len(a) / SR:.1f}s {len(data) // 1024}KB  from {name}")
