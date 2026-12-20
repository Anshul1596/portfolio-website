// Spotlight border pointer tracking: writes --x/--y CSS vars on the
// hovered card, rAF-throttled so pointermove never thrashes layout.
// Mouse/pen only — touch pointers are ignored (no stuck glow on tap).
export function handleSpotlightMove(event) {
  if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  if (el.dataset.spotRaf) {
    el.dataset.spotX = String(x);
    el.dataset.spotY = String(y);
    return;
  }
  el.dataset.spotRaf = '1';
  el.dataset.spotX = String(x);
  el.dataset.spotY = String(y);
  requestAnimationFrame(() => {
    el.style.setProperty('--x', `${el.dataset.spotX}px`);
    el.style.setProperty('--y', `${el.dataset.spotY}px`);
    delete el.dataset.spotRaf;
  });
}
