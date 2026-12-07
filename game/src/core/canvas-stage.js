import { W, H } from './layout.js';

// Makes the canvas a fixed 1024x640 stage and scales it with CSS to fit the window.
export function createStage(canvas) {
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const fit = () => {
    const s = Math.min(window.innerWidth / W, window.innerHeight / H);
    canvas.style.width = Math.floor(W * s) + 'px';
    canvas.style.height = Math.floor(H * s) + 'px';
  };
  fit();
  window.addEventListener('resize', fit);
  return ctx;
}

// Converts a pointer event to stage pixels.
export function toStage(canvas, e) {
  const r = canvas.getBoundingClientRect();
  return { x: ((e.clientX - r.left) * W) / r.width, y: ((e.clientY - r.top) * H) / r.height };
}
