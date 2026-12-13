# final v3 file checks: mux, probe, loudness, contact sheets, final-mix scan
set -e
cd /tmp/claude-0/s/806278690135/scratchpad/ep02/video
ffmpeg -y -v error -i out.mp4 -i ../full/m2.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart LearnVexa_MSWord_EP02_FULL.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration,nb_frames -of compact LearnVexa_MSWord_EP02_FULL.mp4
ffmpeg -v info -i LearnVexa_MSWord_EP02_FULL.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -A12 "Summary" | grep -E "I:|LRA:|Peak:" 
ffmpeg -v error -i LearnVexa_MSWord_EP02_FULL.mp4 -f null - && echo DECODE_OK
ffmpeg -v info -i LearnVexa_MSWord_EP02_FULL.mp4 -vf "blackdetect=d=0.3:pix_th=0.05,freezedetect=n=0.001:d=6" -an -f null - 2>&1 | grep -E "black_start|freeze_start" | head -20 || true
rm -rf qc3; mkdir qc3
ffmpeg -v error -i LearnVexa_MSWord_EP02_FULL.mp4 -vf "fps=1/4,scale=640:-1,drawtext=text='%{pts\:hms}':x=8:y=8:fontsize=22:fontcolor=yellow:box=1:boxcolor=black@0.7,tile=4x3" -q:v 4 qc3/sheet%02d.jpg
ls qc3 | wc -l
