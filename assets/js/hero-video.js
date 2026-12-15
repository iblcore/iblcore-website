/* The home page's hero video (partial page/hero): plays muted on a loop
   unless the reader's system asks for less motion, when its still picture
   stays. The pause button is hidden in the markup and shown here, so
   without JavaScript the still picture shows and nothing moves. */
(() => {
  const video = document.querySelector(".hero video");
  const button = document.querySelector(".hero__pause");
  if (!video || !button) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const label = button.querySelector(".visually-hidden");
  const show = (playing) => {
    button.querySelector('[data-when="playing"]').hidden = !playing;
    button.querySelector('[data-when="paused"]').hidden = playing;
    label.textContent = playing ? "Pause the animation" : "Play the animation";
  };

  button.hidden = false;
  button.addEventListener("click", () => {
    if (video.paused) { video.play(); } else { video.pause(); }
  });
  video.addEventListener("play", () => show(true));
  video.addEventListener("pause", () => show(false));
  video.play().catch(() => show(false));   // the browser refused: offer Play
})();
