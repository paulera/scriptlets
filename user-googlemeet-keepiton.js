// ==UserScript==
// @name         Keep meet on
// @namespace    http://tampermonkey.net/
// @version      2025-10-07
// @description  try to take over the world!
// @author       You
// @match        https://meet.google.com/*-*-*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=meet.google.com
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    const checkInterval = 3000; // ms
    const postClickWait = 2000; // ms

  function findStayButton() {
    const buttons = document.querySelectorAll('button[data-mdc-dialog-button-default]');
    for (const b of buttons) {
      if (/stay in the call/i.test(b.textContent || '')) return b;
    }
    return null;
  }

  function isVisible(el) {
    if (!el || el.disabled) return false;
    const s = getComputedStyle(el);
    if (s.display === 'none' || s.visibility === 'hidden' || s.opacity === '0') return false;
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  const timer = setInterval(() => {
    const btn = findStayButton();
    if (btn && isVisible(btn)) {
      btn.click();
        console.log("Clicking the button \"Stay in the call\"");
      clearInterval(timer);
      setTimeout(() => {}, postClickWait);
    }
  }, checkInterval);

})();
