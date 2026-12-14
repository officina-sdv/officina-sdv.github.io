// SPDX-FileCopyrightText: 2026 The Officina SDV Authors
// SPDX-License-Identifier: Apache-2.0
// The timing loop shared by the animated diagrams: each step may travel (a pulse moves along its
// connections), then it dwells. The loop plays only while the diagram is visible, pauses while the
// mouse or the keyboard focus is on it or after "Pause animation", and does nothing for visitors who
// ask for reduced motion.
export interface Hooks {
  count: number;
  travels: (k: number) => boolean;
  begin: (k: number) => void;
  frame: (k: number, t: number) => void;
  arrive: (k: number) => void;
  dwell: (k: number) => number;
}

export const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

// The "Pause animation" button of a diagram. It comes first in the figure, so that the keyboard
// reaches it before the blocks, and it works by touch, where there is no hover.
export function pauseButton(root: HTMLElement, onChange: (paused: boolean) => void): void {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'dg-pause';
  let paused = false;
  const label = () => { b.textContent = paused ? 'Play animation' : 'Pause animation'; };
  b.addEventListener('click', () => {
    paused = !paused;
    label();
    onChange(paused);
  });
  label();
  root.prepend(b);
}

export function animate(root: HTMLElement, hooks: Hooks, travel = 800): void {
  if (hooks.count === 0 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let k = 0;
  let phase: 'travel' | 'dwell' = 'dwell';
  let elapsed = 0;
  let last = 0;
  let visible = false;
  let hover = false;
  let focus = false;
  let paused = false;
  let running = false;
  const stopped = () => !visible || hover || focus || paused;

  const start = (i: number) => {
    k = i;
    elapsed = 0;
    hooks.begin(i);
    if (hooks.travels(i)) phase = 'travel';
    else {
      phase = 'dwell';
      hooks.arrive(i);
    }
  };
  const loop = (now: number) => {
    if (stopped()) {
      running = false;
      last = 0;
      return;
    }
    const dt = last ? Math.min(now - last, 100) : 0;
    last = now;
    elapsed += dt;
    if (phase === 'travel') {
      hooks.frame(k, Math.min(elapsed / travel, 1));
      if (elapsed >= travel) {
        phase = 'dwell';
        elapsed = 0;
        hooks.arrive(k);
      }
    } else if (elapsed >= hooks.dwell(k)) {
      start((k + 1) % hooks.count);
    }
    requestAnimationFrame(loop);
  };
  const kick = () => {
    if (!running && !stopped()) {
      running = true;
      last = 0;
      requestAnimationFrame(loop);
    }
  };
  new IntersectionObserver((entries) => {
    visible = entries.some((e) => e.isIntersecting);
    kick();
  }, { threshold: 0.25 }).observe(root);
  // Pause under the mouse only: a tap on a phone has no matching leave.
  root.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hover = true; });
  root.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { hover = false; kick(); } });
  // Pause while the keyboard is on a block, so that its description can be read.
  // Keyboard focus only: a tap also focuses a link, and nothing would release it.
  root.addEventListener('focusin', (e) => {
    const el = e.target as Element;
    if (!el.closest('.dg-pause') && el.matches(':focus-visible')) focus = true;
  });
  root.addEventListener('focusout', () => { focus = false; kick(); });
  // "Play" is pressed with the mouse on the figure: do not wait for the mouse to leave.
  pauseButton(root, (p) => {
    paused = p;
    if (!p) hover = false;
    kick();
  });
  start(0);
}
