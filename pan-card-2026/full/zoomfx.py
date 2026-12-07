"""Animated zoom-in/out (from a capture's .zoom.json) as an ffmpeg scale+crop chain to 1920x1080."""
import json, os


def zoom_chain(SEGD, name):
    """Smooth zoom-in/out windows (from the capture's .zoom.json) as an ffmpeg scale+crop chain to 1920x1080."""
    zj = f"{SEGD}/{name}.mp4.zoom.json"
    zs = json.load(open(zj)) if os.path.exists(zj) else []
    if not zs:
        return "scale=1920:1080:flags=lanczos"
    R = 0.45
    def S(z):
        w = f"(clip((t-{z['a']:.3f})/{R}\\,0\\,1)*clip(({z['z']:.3f}-t)/{R}\\,0\\,1))"
        return f"({w}*{w}*(3-2*{w}))"
    Z = "(1" + "".join(f"+{z['k'] - 1:.3f}*{S(z)}" for z in zs) + ")"
    SW = "(0.0001" + "".join(f"+{S(z)}" for z in zs) + ")"
    CX = "((0" + "".join(f"+{z['cx']:.4f}*{S(z)}" for z in zs) + f")/{SW})"
    CY = "((0" + "".join(f"+{z['cy']:.4f}*{S(z)}" for z in zs) + f")/{SW})"
    return (f"scale=w='2*trunc(960*{Z})':h='2*trunc(540*{Z})':eval=frame:flags=bicubic,"
            f"crop=1920:1080:x='clip({CX}*1920*{Z}-960\\,0\\,1920*{Z}-1920)':y='clip({CY}*1080*{Z}-540\\,0\\,1080*{Z}-1080)'")
