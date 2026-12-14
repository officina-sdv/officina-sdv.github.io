// SPDX-FileCopyrightText: 2026 The Officina SDV Authors
// SPDX-License-Identifier: Apache-2.0
// On a narrow screen a diagram keeps a readable size inside a sideways scroller. This adds the
// hint "Swipe to see the whole diagram" under it, only while the diagram is wider than its box,
// and hides the hint once the reader has touched the diagram. While a diagram plays, the scroller follows the
// step that is playing, until the reader scrolls by hand.
export function swipeHint(fig: HTMLElement, scroller: HTMLElement): void {
  const hint = document.createElement('p');
  hint.className = 'dg-swipe';
  hint.textContent = 'Swipe to see the whole diagram →';
  hint.hidden = true;
  scroller.after(hint);
  // Only the reader's own hand hides it: the scroller also moves by itself while the diagram plays.
  let touched = false;
  const update = () => { hint.hidden = touched || scroller.scrollWidth <= scroller.clientWidth + 4; };
  const touch = () => { touched = true; update(); };
  scroller.addEventListener('pointerdown', touch, { passive: true });
  scroller.addEventListener('wheel', touch, { passive: true });
  new ResizeObserver(update).observe(scroller);
  update();
}

export function follower(scroller: HTMLElement): (el: Element | null | undefined) => void {
  let free = true;
  const stop = () => { free = false; };
  scroller.addEventListener('pointerdown', stop, { passive: true });
  scroller.addEventListener('wheel', stop, { passive: true });
  return (el) => {
    if (!free || !el || scroller.scrollWidth <= scroller.clientWidth + 4) return;
    const s = scroller.getBoundingClientRect();
    const b = el.getBoundingClientRect();
    scroller.scrollTo({ left: scroller.scrollLeft + b.left + b.width / 2 - s.left - s.width / 2, behavior: 'smooth' });
  };
}
