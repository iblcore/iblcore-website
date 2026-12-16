/* Links to other websites open in a new tab, so the reader keeps their
   place here. Each says so to screen readers, in words that are not shown
   (visually-hidden, base.css). Links on this site, email links and files
   to download from it are left alone. Without this script they all open
   in the same tab. */
(() => {
  document.querySelectorAll("a[href]").forEach((link) => {
    const url = new URL(link.href, window.location.href);
    if (!url.protocol.startsWith("http") || url.host === window.location.host) return;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    const note = document.createElement("span");
    note.className = "visually-hidden";
    note.textContent = " (opens in a new tab)";
    link.append(note);
  });
})();
