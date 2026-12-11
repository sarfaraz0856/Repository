# master.sh G  -> m2.wav (final) + m2pre.wav (pre-limiter) ; prints loudness and limiter gain reduction
G=$1; cd /tmp/claude-0/s/806278690135/scratchpad/ep02/full
PRE="[0]acompressor=threshold=-28dB:ratio=3:attack=4:release=120:knee=6,volume=${G}dB,aresample=192000,alimiter=limit=0.70:attack=4:release=90:level=disabled,aresample=48000[v];[1]volume=${G}dB,alimiter=limit=0.15:attack=1:release=30:level=disabled[b];[v][b]amix=inputs=2:normalize=0"
ffmpeg -nostdin -v error -y -i voice_stem.wav -i bed_stem.wav -filter_complex "$PRE[m]" -map "[m]" -c:a pcm_f32le m2pre.wav
ffmpeg -nostdin -v error -y -i m2pre.wav -af "aresample=192000,alimiter=limit=0.84:attack=3:release=60:level=disabled,aresample=48000" -c:a pcm_f32le m2.wav
ffmpeg -nostdin -hide_banner -i m2.wav -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I:|Peak:)"
../../voice/cbx/bin/python -c "
import soundfile as sf,numpy as np
a,sr=sf.read('m2pre.wav');b,_=sf.read('m2.wav');n=min(len(a),len(b));blk=sr//20;m=n//blk
pa=np.abs(a[:m*blk]).reshape(m,blk).max(1);pb=np.abs(b[:m*blk]).reshape(m,blk).max(1)
gr=20*np.log10((pb+1e-6)/(pa+1e-6));act=pa>0.05
print('active',act.sum(),' '.join(f'GR<{th}:{(gr[act]<th).sum()}' for th in [-1,-2,-3,-6]))"
