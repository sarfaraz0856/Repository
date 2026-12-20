# Join the parts

Put all `partN.mp4` files and `join_list.txt` in one folder, then run:

    ffmpeg -f concat -safe 0 -i join_list.txt -c copy what_claude_can_do_ep05.mp4

The parts are lossless cuts of the final 1080p video; joining does not re-encode.
