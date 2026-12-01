(function () {
    'use strict';

    const SHORTCUTS = {
        "Archive": "e",
        "Delete": "#",
        "Reply": "r",
        "Reply all": "a",
        "Forward": "f",
        "Mark as read": "Shift+i",
        "Mark as unread": "Shift+u",
        "Report spam": "!",
        "Snooze": "b",
        "Move to": "v",
        "Older": "j",
        "Newer": "k",
        "Back to Inbox": "gi",
        "Add to Tasks": "Shift+t",
        "Back to Inbox": "gi",
        "Add to Tasks": "Shift+t",
        "More email options": "."
    };

    const FLAG = "data-shortcut-injected";

    function normalizeLabel(label) {
        return label.replace(/\.$/, '').trim();
    }

    function injectShortcut_old(button, shortcut) {
        if (button.hasAttribute(FLAG)) return;

        // Force vertical stacking without breaking layout
        button.style.display = "flex";
        button.style.flexDirection = "column";
        button.style.alignItems = "center";
        button.style.justifyContent = "center";

        const hint = document.createElement("div");
        hint.textContent = shortcut;
        hint.style.fontSize = "12px";
        hint.style.color = "#8a8a8a";
        hint.style.marginTop = "2px";
        hint.style.lineHeight = "1";
        hint.style.pointerEvents = "none";
        hint.style.userSelect = "none";

        button.appendChild(hint);
        button.setAttribute(FLAG, "true");
    }

    function injectShortcut(button, shortcut) {
        if (button.hasAttribute(FLAG)) return;

        // Preserve existing layout but stack visually
        button.style.display = "inline-flex";
        button.style.flexDirection = "column";
        button.style.alignItems = "center";
        button.style.justifyContent = "center";

        const hint = document.createElement("div");
        hint.textContent = shortcut;

        hint.style.fontSize = "12px";
        hint.style.color = "#909090";
        hint.style.marginTop = "1px";
        hint.style.lineHeight = "1";
        hint.style.pointerEvents = "none";
        hint.style.userSelect = "none";
        hint.style.fontWeight = "500";
        hint.style.letterSpacing = "0.2px";

        button.appendChild(hint);
        button.setAttribute(FLAG, "true");
    }

    function scan() {
        const buttons = document.querySelectorAll('div[role="button"][aria-label]');
        buttons.forEach(button => {
            const label = normalizeLabel(button.getAttribute("aria-label"));
            if (SHORTCUTS[label]) {
                injectShortcut(button, SHORTCUTS[label]);
            }
        });
    }

    function observe() {
        const observer = new MutationObserver((mutations) => {
            for (const mutation of mutations) {

                // process mutation for changed nodes
                if (mutation.type === "attributes") {
                    const button = mutation.target;
                    const label = normalizeLabel(button.getAttribute("aria-label"));
                    if (SHORTCUTS[label]) {
                        injectShortcut(button, SHORTCUTS[label]);
                    }
                    continue;
                }

                // process mutation for added nodes
                for (const node of mutation.addedNodes) {

                    if (!(node instanceof HTMLElement)) continue;

                    // If the added node itself is a button
                    if (node.matches?.('div[role="button"][aria-label]')) {
                        const label = normalizeLabel(node.getAttribute("aria-label"));
                        if (SHORTCUTS[label]) {
                            injectShortcut(node, SHORTCUTS[label]);
                        }
                    }

                    // If buttons exist inside the added subtree
                    const buttons = node.querySelectorAll?.('div[role="button"][aria-label]');
                    buttons?.forEach(button => {
                        const label = normalizeLabel(button.getAttribute("aria-label"));
                        if (SHORTCUTS[label]) {
                            injectShortcut(button, SHORTCUTS[label]);
                        }
                    });
                }
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["aria-label"]
        });
    }

    function init() {
        scan();
        observe();
    }

    window.addEventListener("load", () => {
        setTimeout(init, 1200);
    });

})();
