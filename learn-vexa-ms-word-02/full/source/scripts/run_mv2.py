# Same as run_mv.py, but shifts the random seed (SEED_OFFSET) to get a different take. make_voice.py itself is unchanged.
import os, sys, runpy, torch
os.cpu_count = lambda: int(os.environ.get('MV_THREADS', '2'))
_ms = torch.manual_seed
off = int(os.environ.get('SEED_OFFSET', '0'))
torch.manual_seed = lambda s: _ms(s + off)
sys.argv = ['make_voice.py'] + sys.argv[1:]
runpy.run_path('make_voice.py', run_name='__main__')
