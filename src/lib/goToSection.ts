// In-page jump to a home-page section that also moves keyboard focus there, so the next Tab continues from
// the section instead of from the link, menu or search box that triggered it. Scrolling follows the page's
// CSS scroll-behavior, which is smooth unless the visitor prefers reduced motion.
export const goToSection = (id: string) => {
  const target = document.getElementById(id);
  if (!target) return false;
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  history.pushState(null, '', `#${id}`);
  target.scrollIntoView();
  target.focus({ preventScroll: true });
  return true;
};
