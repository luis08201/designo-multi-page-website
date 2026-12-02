'use strict';

const toggle = document.querySelector('#menu-toggle');
const nav = document.querySelector('#main-nav');
const shade = document.querySelector('.nav-shade');
const mobile = matchMedia('(max-width: 679px)');
const firstLink = nav.querySelector('a');

function isOpen() {
  return toggle.getAttribute('aria-expanded') === 'true';
}

function setMenu(open, focus) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  nav.hidden = mobile.matches && !open;
  shade.hidden = !open;
  if (focus) (open ? firstLink : toggle).focus();
}

toggle.addEventListener('click', () => setMenu(!isOpen(), true));
// Keep focus on the link until the backdrop's real click can close the menu.
shade.addEventListener('mousedown', event => {
  if (event.button === 0) event.preventDefault();
});
shade.addEventListener('click', () => setMenu(false, true));
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !isOpen()) return;
  event.preventDefault();
  setMenu(false, true);
});
document.addEventListener('focusin', event => {
  if (isOpen() && event.target !== toggle && !nav.contains(event.target)) setMenu(false, false);
});
mobile.addEventListener('change', () => {
  const previous = document.activeElement;
  // JS owns button visibility; CSS must not hide it before it hands off focus.
  if (mobile.matches) {
    toggle.hidden = false;
    if (nav.contains(previous)) toggle.focus({preventScroll: true});
    setMenu(false, false);
  } else {
    setMenu(false, false);
    if (previous === toggle) firstLink.focus({preventScroll: true});
    toggle.hidden = true;
  }
});

function focusDestination(hash) {
  const target = hash && document.getElementById(hash.slice(1));
  if (!target) return;
  if (!target.matches('[tabindex]')) target.setAttribute('tabindex', '-1');
  target.focus({preventScroll: true});
}

document.addEventListener('click', event => {
  const link = event.target.closest('a[href]');
  if (!link || event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (isOpen() && nav.contains(link)) setMenu(false, false);
  if (!link.getAttribute('href').startsWith('#')) return;
  // Same-fragment links do not fire hashchange; wait for native navigation in either case.
  requestAnimationFrame(() => focusDestination(link.hash));
});
window.addEventListener('hashchange', () => focusDestination(location.hash));
toggle.hidden = !mobile.matches;
setMenu(false, false);
focusDestination(location.hash);
