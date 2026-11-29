/* stages.js｜左侧读到哪里，右侧就换成那一屏。 */
(() => {
  const stages = document.querySelectorAll('[data-stage]');
  if (!stages.length || !('IntersectionObserver' in window)) return;

  stages.forEach((stage) => {
    const steps = Array.from(stage.querySelectorAll('[data-step]'));
    const shots = Array.from(stage.querySelectorAll('.stage__shot img'));
    if (!steps.length || shots.length !== steps.length) return;

    const setActive = (index) => {
      steps.forEach((step, i) => step.setAttribute('aria-current', String(i === index)));
      shots.forEach((img, i) => img.classList.toggle('is-on', i === index));
    };

    // 视口中线上下各 20% 的窄带：哪一段进带，就算"正在讲哪一段"
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        setActive(Number(entry.target.dataset.step));
      }
    }, { rootMargin: '-40% 0px -40% 0px', threshold: 0 });

    steps.forEach((step) => io.observe(step));
  });
})();
