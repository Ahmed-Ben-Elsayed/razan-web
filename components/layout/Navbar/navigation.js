export function isPathActive(href, pathname) {
  if (!href.startsWith("/")) return false;

  return pathname === href || pathname.startsWith(`${href}/`);
}
