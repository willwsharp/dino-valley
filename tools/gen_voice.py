# Narrator clips for Dino Valley: each dinosaur's name and a fact (same voice as Ocean Splash).
# usage: python gen_voice.py <kokoro model dir> <out dir> [--check]   (--check only prints the sounds it will say)
import sys, os, numpy as np
from kokoro_onnx import Kokoro
model_dir, out_dir = sys.argv[1], sys.argv[2]
k = Kokoro(os.path.join(model_dir, "kokoro-v1.0.int8.onnx"), os.path.join(model_dir, "voices-v1.0.bin"))
# (checked with --check: the voice says every real name correctly)
LINES = {
    "trex": "T. rex! Tyrannosaurus rex had teeny tiny arms, but a great big head.",
    "triceratops": "Triceratops! Its name means three-horned face.",
    "stegosaurus": "Stegosaurus! It had big plates on its back, and spikes on its tail.",
    "brachiosaurus": "Brachiosaurus! It was so tall, it could eat leaves from the tops of the trees.",
    "ankylosaurus": "Ankylosaurus! It was covered in armor, with a club on the end of its tail.",
    "parasaurolophus": "Parasaurolophus! It could honk like a trumpet, through the crest on its head.",
    "pteranodon": "Pteranodon! It could fly, and it swooped down to catch fish.",
    "velociraptor": "Velociraptor! It was small and super fast, and covered in feathers.",
    "spinosaurus": "Spinosaurus! It had a big sail on its back, and it loved to catch fish.",
    "diplodocus": "Diplodocus! It had a super long neck, and an even longer tail.",
    "pachycephalosaurus": "Pachycephalosaurus! It had a thick, hard dome on top of its head.",
    "baby": "A baby dinosaur! Dinosaurs hatched from eggs, just like birds do.",
}
sys.stdout.reconfigure(encoding='utf-8')
for key, text in LINES.items():
    if '--check' in sys.argv:
        try: print(key, '->', k.tokenizer.phonemize(text.split('!')[0], 'en-us'))
        except Exception as e: print(key, 'ERR', e)
        continue
    import lameenc
    a, sr = k.create(text, voice="af_heart", speed=0.9, lang="en-us")
    idx = np.where(np.abs(a) > .01)[0]
    if len(idx): a = a[max(0, idx[0] - int(.04 * sr)):idx[-1] + int(.04 * sr)]
    enc = lameenc.Encoder(); enc.set_bit_rate(64); enc.set_in_sample_rate(sr); enc.set_channels(1); enc.set_quality(2)
    data = enc.encode((np.clip(a, -1, 1) * 32767).astype(np.int16).tobytes()) + enc.flush()
    open(os.path.join(out_dir, f"dino_{key}.mp3"), "wb").write(data)
    print(key, f"{len(a) / sr:.1f}s", len(data) // 1024, "KB")
