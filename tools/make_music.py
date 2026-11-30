# Dino Valley's music: a gentle kalimba tune over warm chords and a soft breeze, looping with no seam.
# 70 beats a minute, 16 bars (the game loops at exactly 16 * 4 * 60 / 70 seconds).
# usage: python make_music.py <out.mp3>
import sys, numpy as np, lameenc
SR = 32000
BEAT = 60 / 70
BAR = BEAT * 4
P = 16 * BAR
N = int(P * SR)
f = lambda m: 440 * 2 ** ((m - 69) / 12)
# F major, sunny and calm: F  Dm  Bb  C | F  Am  Bb  C
CHORDS = [[53, 57, 60, 65], [50, 57, 62, 65], [46, 53, 58, 62], [48, 55, 60, 64],
          [53, 57, 60, 65], [45, 52, 57, 60], [46, 53, 58, 62], [48, 52, 55, 60]]
BASS = [41, 38, 34, 36, 41, 33, 34, 36]
# kalimba melody (bar, beat, note, beats), two passes
A = [(0,0,72,1),(0,1,74,1),(0,2,77,2),(1,0,74,2),(1,2,72,2),(2,0,70,1),(2,1,72,1),(2,2,74,2),(3,0,72,4),
     (4,0,77,1),(4,1,79,1),(4,2,81,2),(5,0,79,2),(5,2,76,2),(6,0,74,2),(6,2,72,1),(6,3,70,1),(7,0,72,4)]
B = [(0,0,81,2),(0,2,79,1),(0,3,77,1),(1,0,74,3),(2,0,74,1),(2,1,77,1),(2,2,79,2),(3,0,76,2),(3,2,72,2),
     (4,0,77,2),(4,2,74,1),(4,3,72,1),(5,0,72,2),(5,2,76,2),(6,0,74,1),(6,1,72,1),(6,2,70,2),(7,0,65,4)]
out = np.zeros(N + SR * 8)
def add(sig, t0): i = int(t0 * SR); out[i:i + len(sig)] += sig

def pad(m, dur):
    t = np.arange(int((dur + 2.5) * SR)) / SR
    s = sum(np.sin(2 * np.pi * f(m) * d * t + ph) for d, ph in ((1, 0), (1.004, 1.1), (.996, 2.3))) / 3
    env = np.clip(t / 1.4, 0, 1) * np.clip((dur + 2.5 - t) / 2.5, 0, 1)
    return s * env ** 1.5
def kalimba(m, dur):   # a plucked metal tine: bright attack, warm fade, a hint of the tine's overtone
    t = np.arange(int((dur + 2.5) * SR)) / SR
    s = np.sin(2 * np.pi * f(m) * t) * np.exp(-t * 2.2) + .35 * np.sin(2 * np.pi * f(m) * 5.4 * t) * np.exp(-t * 14)
    s += .15 * np.sin(2 * np.pi * f(m) * 2 * t) * np.exp(-t * 5)
    return s * np.clip(t / .004, 0, 1)
def bass(m, dur):
    t = np.arange(int((dur + 1.5) * SR)) / SR
    return (np.sin(2 * np.pi * f(m) * t) + .25 * np.sin(4 * np.pi * f(m) * t)) * np.clip(t / .25, 0, 1) * np.exp(-t * .5)

for k in range(16):
    t0 = k * BAR
    for m in CHORDS[k % 8]: add(pad(m, BAR) * .05, t0)
    add(bass(BASS[k % 8], BAR) * .16, t0)
    add(bass(BASS[k % 8] + 7, BEAT) * .05, t0 + 2 * BEAT)
    # a soft off-beat shaker of kalimba notes from the chord
    for b in (1.5, 3.5): add(kalimba(CHORDS[k % 8][2] + 12, .5) * .035, t0 + b * BEAT)
for mel, off in ((A, 0), (B, 8)):
    for bar, beat, m, ln in mel: add(kalimba(m, ln * BEAT) * .17, (bar + off) * BAR + beat * BEAT)

loop = out[:N].copy(); tail = out[N:]
for i in range(0, len(tail), N): loop[:len(tail[i:i + N])] += tail[i:i + N]
# a soft breeze: low filtered noise that rises and falls (whole gusts per loop, so it loops cleanly)
rng = np.random.default_rng(3)
spec = np.fft.rfft(rng.standard_normal(N)); fr = np.fft.rfftfreq(N, 1 / SR)
spec *= 1 / (1 + (fr / 500) ** 2); spec[fr < 60] = 0
wind = np.fft.irfft(spec, N); wind /= wind.std()
t = np.arange(N) / SR
loop += wind * (.5 - .5 * np.cos(2 * np.pi * t * 6 / P)) ** 2 * .02

loop = loop / (np.abs(loop).max() + 1e-9) * .85
full = np.concatenate([loop, loop[:SR * 2]])   # a bit extra, so the game can loop between exact points
enc = lameenc.Encoder(); enc.set_bit_rate(64); enc.set_in_sample_rate(SR); enc.set_channels(1); enc.set_quality(2)
data = enc.encode((full * 32767).astype(np.int16).tobytes()) + enc.flush()
open(sys.argv[1], 'wb').write(data)
print(f'loop {P:.3f}s, {len(data) // 1024} KB')
