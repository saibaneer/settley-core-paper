const slides = Array.from(document.querySelectorAll(".slide"));
const counter = document.getElementById("counter");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
let index = 0;

document.body.classList.add("presentation-mode");

function showSlide(nextIndex) {
  index = Math.max(0, Math.min(slides.length - 1, nextIndex));
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
    slide.setAttribute("aria-hidden", i === index ? "false" : "true");
  });
  counter.textContent = `${index + 1} / ${slides.length}`;
  history.replaceState(null, "", `#slide-${index + 1}`);
}

function fromHash() {
  const match = window.location.hash.match(/slide-(\d+)/);
  if (!match) return 0;
  return Number(match[1]) - 1;
}

prev.addEventListener("click", () => showSlide(index - 1));
next.addEventListener("click", () => showSlide(index + 1));

document.addEventListener("keydown", (event) => {
  if (["ArrowRight", "PageDown", " "].includes(event.key)) {
    event.preventDefault();
    showSlide(index + 1);
  }
  if (["ArrowLeft", "PageUp", "Backspace"].includes(event.key)) {
    event.preventDefault();
    showSlide(index - 1);
  }
  if (event.key.toLowerCase() === "p") {
    document.body.classList.toggle("presentation-mode");
    slides.forEach((slide) => slide.classList.add("active"));
  }
});

window.addEventListener("hashchange", () => showSlide(fromHash()));
showSlide(fromHash());

