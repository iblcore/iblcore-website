/* Copy buttons: a button with data-copy puts that text on the clipboard
   and says "Copied" for two seconds; screen readers hear it too (the
   button is a polite live region). The buttons are hidden in the markup
   and shown here, so a browser without JavaScript (or without clipboard
   access) shows none. Used by components/citations. */
(() => {
  const buttons = document.querySelectorAll("button[data-copy]");
  if (!buttons.length || !navigator.clipboard) return;

  buttons.forEach((button) => {
    const label = button.textContent;
    let timer;
    button.hidden = false;
    button.setAttribute("aria-live", "polite");
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        button.textContent = "Copied";
      } catch {
        button.textContent = "Could not copy";
      }
      clearTimeout(timer);   // a second click starts the two seconds again
      timer = setTimeout(() => { button.textContent = label; }, 2000);
    });
  });
})();
