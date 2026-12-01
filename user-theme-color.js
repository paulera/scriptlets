(() => {
  const color = '#' + '{{1}}'.replace(/^#/, '');
  const pathFilter = '{{2}}';

  if (pathFilter && pathFilter !== '{{2}}' && !window.location.pathname.includes(pathFilter)) {
    return;
  }

  const apply = () => {
    const metas = document.querySelectorAll('meta[name="theme-color"]');
    if (!metas.length) {
      const meta = document.createElement('meta');
      meta.name = 'theme-color';
      meta.content = color;
      document.head.appendChild(meta);
      return;
    }
    metas.forEach(meta => {
      if (meta.hasAttribute('media')) meta.removeAttribute('media');
      if (meta.content !== color) meta.content = color;
    });
  };

  const start = () => {
    apply();
    new MutationObserver(apply).observe(document.head, {
      childList: true,
      subtree: true,
      attributes: true
    });
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
