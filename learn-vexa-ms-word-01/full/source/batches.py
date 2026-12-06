import json, os
beats = [b for b in json.load(open('beats.json')) if not b['hi'].startswith('REUSE')]
os.makedirs('batches', exist_ok=True)
N = 12
for k in range(0, len(beats), N):
    chunk = beats[k:k+N]; name = f'batches/b{k//N:02d}'
    open(name + '.txt', 'w').write('\n'.join(b['hi'] for b in chunk) + '\n')
    open(name + '.ids', 'w').write('\n'.join(b['id'] for b in chunk) + '\n')
print(len(os.listdir('batches'))//2, 'batches')
