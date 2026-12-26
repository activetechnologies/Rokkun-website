# one small sheet of all pictures, printed into the log as base64 between two marks
import glob, base64, io
from PIL import Image
f = sorted(glob.glob('shots/*.png')); w, h = 200, 434
rows = {}
for p in f: rows.setdefault(p.rsplit('-', 1)[0], []).append(p)
s = Image.new('RGB', (w * 5, h * len(rows)), 'white')
for r, k in enumerate(sorted(rows)):
    for p in rows[k]: s.paste(Image.open(p).convert('RGB').resize((w, h)), ((int(p.rsplit('-', 1)[1][0]) - 1) * w, r * h))
    im = Image.open(rows[k][-1]).convert('L').resize((w, h)); a = im.crop((8, 90, 130, 330)); print('BRIGHTEST words', k, a.getextrema()[1])
b = io.BytesIO(); s.save(b, 'JPEG', quality=60); t = base64.b64encode(b.getvalue()).decode()
print('SHEET-BEGIN')
for i in range(0, len(t), 4000): print(t[i:i + 4000])
print('SHEET-END', sorted(rows))
