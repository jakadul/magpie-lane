// Runs update(dt) then render() every animation frame; dt is capped so a background tab never jumps the walk.
export function startLoop(update, render) {
  let last = performance.now();
  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    update(dt);
    render();
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
