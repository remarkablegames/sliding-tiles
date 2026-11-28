const TABLET = 768;

export function isMobile(): boolean {
  return window.innerWidth < TABLET;
}

export function hasTouch(): boolean {
  return navigator.maxTouchPoints > 0 || 'ontouchstart' in window;
}
