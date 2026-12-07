(() => {
  if (location.hostname !== 'web.whatsapp.com') return;

  const CLS = 'user-chats-collapsed';
  const BTN = 'user-chats-toggle';
  const root = document.documentElement;

  const css = `
    html.${CLS} .two > div:has(> #side) { display: none !important; }
    #${BTN} {
      width: 40px; height: 40px; padding: 0; margin: 0 auto;
      border: 0; border-radius: 50%; background: transparent; color: inherit;
      display: flex; align-items: center; justify-content: center; cursor: pointer;
    }
    #${BTN}:hover { background: rgba(0, 0, 0, .08); }
    #${BTN} svg { transition: transform .2s; }
    html.${CLS} #${BTN} svg { transform: rotate(180deg); }
    html.${CLS} .two > div:has(> #side) { display: none !important; }
    html.${CLS} .two { min-width: 0 !important; }
    html.${CLS} [data-testid=drawer-middle] { border-left: 0 !important; }
  `;

  let collapsed = false;
  try { collapsed = localStorage.getItem(CLS) === '1'; } catch (e) {}
  root.classList.toggle(CLS, collapsed);

  const toggle = () => {
    collapsed = !collapsed;
    root.classList.toggle(CLS, collapsed);
    try { localStorage.setItem(CLS, collapsed ? '1' : '0'); } catch (e) {}
    const b = document.getElementById(BTN);
    if (b) b.title = collapsed ? 'Expand chats' : 'Collapse chats';
  };

  const addButton = () => {
    if (document.getElementById(BTN)) return;
    const group = document.querySelector('header[data-testid=chatlist-header] > div > div:first-child > div');
    if (!group) return;
    const b = document.createElement('button');
    b.id = BTN;
    b.type = 'button';
    b.title = collapsed ? 'Expand chats' : 'Collapse chats';
    b.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M15.4 7.4 14 6l-6 6 6 6 1.4-1.4L10.8 12z"/></svg>';
    b.addEventListener('click', toggle);
    group.appendChild(b);
  };

  const init = () => {
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
    addButton();
    new MutationObserver(addButton).observe(document.body, { childList: true, subtree: true });
  };

  if (document.body) init();
  else window.addEventListener('DOMContentLoaded', init, { once: true });
})();
