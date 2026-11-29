/* compare.js｜酒瓶成品图与解剖图的拖动对比（range 输入，键盘可用）。 */
(() => {
  const box = document.querySelector('[data-compare]');
  if (!box) return;

  const range = box.querySelector('.compare__range');
  if (!range) return;

  const apply = () => box.style.setProperty('--x', `${range.value}%`);
  range.addEventListener('input', apply);
  range.addEventListener('change', apply);
  apply();
})();
