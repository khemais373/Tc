import numpy as np, json
from scipy.ndimage import gaussian_filter, sobel
A = np.load('/tmp/gen6/vignc.npy').astype(np.float32)/255; n = len(A)
T = np.stack([gaussian_filter(a, (1, 1, 0))[::2, ::2] for a in A]).reshape(n, -1)
Gr = A @ np.array([.299, .587, .114], np.float32)
G = np.stack([gaussian_filter(np.hypot(sobel(gaussian_filter(g, .7), 0), sobel(gaussian_filter(g, .7), 1)), .8)[::2, ::2] for g in Gr]).reshape(n, -1)
S1 = np.zeros((n, n), np.float32)
for i in range(n): S1[i] = 1 - np.abs(T - T[i]).mean(1)*4      # écart de tons amplifié
Gn = G/(np.linalg.norm(G, axis=1, keepdims=True) + 1e-6); S2 = Gn @ Gn.T
S = np.clip(.4*S1 + .6*S2, 0, 1); np.fill_diagonal(S, 0); np.save('/tmp/gen6/S.npy', S)
A8 = (A*255).astype(np.uint8); np.save('/tmp/gen6/vign.npy', np.stack([a for a in A8]))
for t in [.95, .9, .85, .8, .75, .7]: print(t, int((S >= t).sum()//2), int((S.max(1) >= t).sum()))
