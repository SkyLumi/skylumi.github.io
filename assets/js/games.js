/* =========================================================
   Educational games gallery: translated captions + lightbox
   ========================================================= */

const shots = Array.from(document.querySelectorAll(".shot"));
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCap = document.getElementById("lbCap");
let index = 0;

/* alt texts are built from the (already translated) game title;
   this file loads before app.js so the first langchange is caught */
document.addEventListener("langchange", (e) => {
  document.querySelectorAll(".game-block").forEach((block) => {
    const title = block.querySelector(".game-title").textContent;
    const images = block.querySelectorAll(".shot img");
    images.forEach((img, i) => {
      img.alt = `${title}, ${e.detail["g.shot"]} ${i + 1}`;
      img.dataset.caption = `${title} — ${i + 1}/${images.length}`;
    });
  });
});

function show(i) {
  index = (i + shots.length) % shots.length;
  const img = shots[index].querySelector("img");
  lbImg.src = img.getAttribute("src");
  lbImg.setAttribute("width", img.getAttribute("width"));
  lbImg.setAttribute("height", img.getAttribute("height"));
  lbImg.alt = img.alt;
  lbCap.textContent = img.dataset.caption;
}

shots.forEach((shot, i) =>
  shot.addEventListener("click", () => {
    show(i);
    lightbox.showModal(); // traps focus, closes on Escape, restores focus
  })
);

lightbox.querySelector(".lb-close").addEventListener("click", () => lightbox.close());
lightbox.querySelector(".lb-prev").addEventListener("click", () => show(index - 1));
lightbox.querySelector(".lb-next").addEventListener("click", () => show(index + 1));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.close();
});
lightbox.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") show(index - 1);
  if (e.key === "ArrowRight") show(index + 1);
});
