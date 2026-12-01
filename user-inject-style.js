(() => {
  const css = '{{1}}';
  if (!css || css === '{{1}}') return;

  const inject = () => {
    const style = document.createElement('style');
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
  };

  if (document.head) inject();
  else window.addEventListener('DOMContentLoaded', inject, { once: true });
})();
