# make_captions.py <folder with .srt files> : turns speech-to-text files into web captions (.vtt) beside the blog films.
import re, sys, os, glob, subprocess
R = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')).replace('\\', '/') + '/assets/videos/blog/'
fmt = lambda t: f'{int(t//3600):02d}:{int(t%3600//60):02d}:{t%60:06.3f}'
sec = lambda x: sum(float(v) * k for v, k in zip(x.replace(',', '.').split(':'), (3600, 60, 1)))
spoken = music = 0
for mp4 in sorted(glob.glob(R + '*.mp4')):
    n = os.path.basename(mp4)[:-4]; p = os.path.join(sys.argv[1], 'tmp_' + n + '.srt'); dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp4], capture_output=True, text=True).stdout)
    cues = []; audio = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index', '-of', 'csv=p=0', mp4], capture_output=True, text=True).stdout.strip()
    if os.path.exists(p):
        for m in re.finditer(r'(\d\d:\d\d:\d\d,\d{3}) --> (\d\d:\d\d:\d\d,\d{3})\s*\n([^\n]+)', open(p, encoding='utf8').read()):
            t = m[3].strip()
            if re.fullmatch(r'[\[(♪].*[\])♪]|\W*', t): continue
            cues.append([sec(m[1]), min(sec(m[2]), dur), t])
    end = cues[-1][1] if cues else 0
    if cues: spoken += 1
    else: music += 1
    cues.append([end, dur, '[Music]' if cues else '[Music, no speech]' if audio else '[No sound]'])
    open(R + n + '.vtt', 'w', encoding='utf8', newline='\n').write('WEBVTT\n\n' + '\n\n'.join(f'{fmt(a)} --> {fmt(b)}\n{t}' for a, b, t in cues if b > a) + '\n'); print(n, '|', ' / '.join(c[2] for c in cues))
print('spoken', spoken, 'music only', music)
