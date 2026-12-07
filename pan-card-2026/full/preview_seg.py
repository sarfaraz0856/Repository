"""Apply the zoom chain to one captured segment for preview.  python preview_seg.py <segdir> <name> <out.mp4>"""
import subprocess, sys
from zoomfx import zoom_chain
d, n, o = sys.argv[1:4]
open(o + ".flt", "w").write(f"[0:v]{zoom_chain(d, n)}[v]")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{d}/{n}.mp4", "-filter_complex_script", o + ".flt", "-map", "[v]", "-c:v", "libx264", "-preset", "ultrafast", "-crf", "20", o], check=True)
