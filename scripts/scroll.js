const section = document.getElementById("first-view");
const imgBg = document.querySelector(".kv-bg");
const imgNoBg = document.querySelector(".kv-no-bg");
const webgl = document.getElementById("webgl");

window.addEventListener("scroll", () => {
  const rect = section.getBoundingClientRect();
  const windowHeight = window.innerHeight;

  let progress = 1 + rect.top / windowHeight;
  progress = Math.min(Math.max(progress, 0), 1);

  imgBg.style.opacity = progress;
  imgNoBg.style.opacity = progress;
  webgl.style.opacity = 1 - progress;
});
