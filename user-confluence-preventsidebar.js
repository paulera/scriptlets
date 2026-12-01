console.log ("Waiting for the sidebar button to come up, to shut up the mouseenter listener");
const removeSidebarMouseenterListener = setInterval(() => {
	const sidebarButton = [...document.querySelectorAll('button[aria-live="polite"]')].find(b => b.textContent.trim() === "Expand sidebar");
	if (!sidebarButton) return;
	sidebarButton.addEventListener("mouseenter", e => e.stopImmediatePropagation(), true);
	clearInterval(removeSidebarMouseenterListener);
	console.log ("Sidebar mouse event deactivated");	
}, 500);
