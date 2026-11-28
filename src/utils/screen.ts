const TABLET = 768;

export function isMobile(): boolean {
  return window.innerWidth < TABLET;
}
