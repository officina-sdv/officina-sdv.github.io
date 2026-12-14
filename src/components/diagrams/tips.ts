// SPDX-FileCopyrightText: 2026 The Officina SDV Authors
// SPDX-License-Identifier: Apache-2.0
// A short description over a diagram block, on hover or keyboard focus. Blocks carry
// data-tip-title and data-tip-desc; a block that is a link adds "Open its page".
// On a touch screen there is no hover: the first tap on a block shows its description and the
// second tap on the same block opens its page.
export function tips(fig: HTMLElement): void {
  const blocks = fig.querySelectorAll<HTMLElement | SVGElement>('[data-tip-desc]');
  if (!blocks.length) return;
  const tip = document.createElement('div');
  tip.className = 'dg-tip';
  tip.hidden = true;
  const title = document.createElement('strong');
  const desc = document.createElement('span');
  const more = document.createElement('em');
  more.textContent = 'Open its page →';
  let touch = false;
  let active: Element | null = null;
  fig.addEventListener('pointerdown', (e) => { touch = e.pointerType !== 'mouse'; }, { capture: true });
  tip.append(title, desc, more);
  fig.append(tip);

  const show = (el: Element) => {
    title.textContent = el.getAttribute('data-tip-title') ?? '';
    desc.textContent = el.getAttribute('data-tip-desc') ?? '';
    more.hidden = !el.closest('a');
    more.textContent = touch ? 'Tap again to open its page →' : 'Open its page →';
    tip.hidden = false;
    const box = el.getBoundingClientRect();
    const f = fig.getBoundingClientRect();
    const w = tip.offsetWidth;
    const left = Math.max(0, Math.min(box.left - f.left + box.width / 2 - w / 2, f.width - w));
    const above = box.top - f.top - tip.offsetHeight - 8;
    tip.style.left = `${left}px`;
    tip.style.top = `${above >= 0 ? above : box.bottom - f.top + 8}px`;
  };
  const hide = () => { tip.hidden = true; active = null; };
  document.addEventListener('pointerdown', (e) => { if (!fig.contains(e.target as Node)) hide(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
  blocks.forEach((el) => {
    const target = el.closest('a') ?? el;
    target.addEventListener('pointerenter', (e) => { if ((e as PointerEvent).pointerType === 'mouse') show(el); });
    target.addEventListener('pointerleave', (e) => { if ((e as PointerEvent).pointerType === 'mouse') hide(); });
    target.addEventListener('click', (e) => {
      if (!touch || active === el) return;
      e.preventDefault();
      show(el);
      active = el;
    });
    target.addEventListener('focus', () => show(el));
    target.addEventListener('blur', hide);
  });
}
