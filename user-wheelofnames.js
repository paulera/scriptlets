(() => {
  const css = `

.info-and-controls {
  display: none !important;
}

`;
  const style = document.createElement("style");
  style.textContent = css;
  document.documentElement.appendChild(style)
})();
