/* scroll-ui.js｜右侧锚点高亮 + 回到顶部。两者都只在有对应标记的页面生效。 */
(() => {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---- 右侧锚点：滚到哪一段，哪一根横线亮 ---- */
  const rail = document.querySelector('[data-rail]');
  if (rail && 'IntersectionObserver' in window) {
    const pairs = Array.from(rail.querySelectorAll('a[href^="#"]'))
      .map((link) => ({ link, section: document.querySelector(link.getAttribute('href')) }))
      .filter((pair) => pair.section);

    const activate = (current) => {
      pairs.forEach(({ link }) => {
        link.setAttribute('aria-current', String(link === current));
      });
    };

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (!visible.length) return;
      const current = pairs.find((pair) => pair.section === visible[0].target);
      if (!current) return;
      activate(current.link);
      // 区块在深色带上时，锚点换成浅色，否则看不见
      rail.classList.toggle('rail--on-dark', Boolean(current.section.closest('.section--field')));
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

    pairs.forEach(({ section }) => observer.observe(section));
  }

  /* ---- 回到顶部：滚过 800px 才出现 ---- */
  const toTop = document.querySelector('[data-to-top]');
  if (toTop) {
    const sync = () => toTop.classList.toggle('is-on', window.scrollY > 800);
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' });
    });
  }
})();
