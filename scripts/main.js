const needle = document.querySelector(".needle");
const links = document.querySelectorAll("svg a");
const flyer = document.querySelector(".flyer");
let current = 0;

links.forEach((link) => {
  const pointNeedle = () => {
    let turn = link.dataset.angle - current;

    while (turn > 180) {
      turn = turn - 360;
    }
    while (turn < -180) {
      turn = turn + 360;
    }

    current = current + turn;
    needle.style.transform = `rotate(${current}deg)`;
  };
  link.addEventListener("mouseenter", pointNeedle);
  link.addEventListener("focus", pointNeedle);
  link.addEventListener("click", (event) => {
    if (!event.metaKey && !event.ctrlKey) {
      event.preventDefault();
      pointNeedle();
      const wait = window.matchMedia("(hover: none)").matches ? 500 : 0;
      setTimeout(() => {
        link.classList.add("chosen");
        link.style.transform = `rotate(${-link.dataset.angle}deg)`;
        needle.style.transform = `rotate(${current - link.dataset.angle}deg)`;
        const word = link.querySelector("text");
        if (link.classList.contains("low")) {
          link.style.transform = "rotate(0deg)";
          word.style.transform = "rotate(0deg)";
        }
        setTimeout(() => {
          flyer.textContent = word.textContent.trim();
          window.location.href = link.getAttribute("href");
        }, 800);
      }, wait);
    }
  });
});
window.addEventListener("pageshow", () => {
  needle.style.transform = `rotate(${current}deg)`;
  flyer.textContent = "";
  links.forEach((link) => {
    link.classList.remove("chosen");
    link.style.transform = "";
    link.querySelector("text").style.transform = "";
  });
});
