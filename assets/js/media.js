/* media.js｜录屏片段：进入视口才播，离开就停；减少动效时一律不自动播。
   点击播放的视频卡（C4D 成片、节气）由这里接管按钮。 */
(() => {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---- 循环预览：进入视口自动播 ---- */
  const clips = document.querySelectorAll('video[data-clip]');
  if (clips.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const video = entry.target;
        if (entry.isIntersecting && !calm.matches) {
          const played = video.play();
          if (played && typeof played.catch === 'function') played.catch(() => {});
        } else {
          video.pause();
        }
      }
    }, { threshold: 0.3 });

    clips.forEach((video) => {
      video.muted = true;          // 浏览器只允许静音自动播
      io.observe(video);
    });

    if (typeof calm.addEventListener === 'function') {
      calm.addEventListener('change', () => {
        if (calm.matches) clips.forEach((video) => video.pause());
      });
    }
  }

  /* ---- 点播：封面 + 播放按钮 ---- */
  document.querySelectorAll('[data-video]').forEach((card) => {
    const video = card.querySelector('video');
    const button = card.querySelector('.play');
    if (!video || !button) return;

    button.addEventListener('click', () => {
      // 同一时间只放一段，避免几段成片一起出声
      document.querySelectorAll('[data-video].is-playing video').forEach((other) => {
        if (other !== video) {
          other.pause();
          other.closest('[data-video]').classList.remove('is-playing');
        }
      });

      video.controls = true;
      card.classList.add('is-playing');
      const played = video.play();
      if (played && typeof played.catch === 'function') played.catch(() => {});
    });

    video.addEventListener('ended', () => {
      card.classList.remove('is-playing');
      video.controls = false;
    });
  });
})();
