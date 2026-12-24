const needle = document.querySelector(".needle");
const links = document.querySelectorAll("svg a");
const flyer = document.querySelector(".flyer");
const bend = document.querySelector("#bend");
let current = 0;
let bendFrame = 0;
let bendAmount = 0;

const setBend = (amount) => {
  const ends = 21 + 105 * amount;
  const middle = 119 - 105 * amount;
  bend.setAttribute("d", `M 150 ${ends} Q 300 ${middle} 450 ${ends}`);
  bendAmount = amount;
};

const flipBend = (target) => {
  cancelAnimationFrame(bendFrame);
  const from = bendAmount;
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min(Math.max((now - start) / 800, 0), 1);
    setBend(from + (target - from) * progress);
    if (progress < 1) {
      bendFrame = requestAnimationFrame(step);
    }
  };
  bendFrame = requestAnimationFrame(step);
};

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
    needle.style.transition = "";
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
          flipBend(1);
        }
        setTimeout(() => {
          flyer.textContent = word.textContent.trim();
          window.location.href = link.getAttribute("href");
        }, 800);
      }, wait);
    }
  });
});
const rideBack = () => {
  needle.style.transition = "transform 0.8s";
  needle.style.transform = `rotate(${current}deg)`;
  flyer.textContent = "";
  flipBend(0);
  links.forEach((link) => {
    link.classList.remove("chosen");
    link.style.transform = "";
    link.querySelector("text").style.transform = "";
  });
};

window.addEventListener("pagereveal", (event) => {
  if (flyer.textContent === "") {
    return;
  }
  if (event.viewTransition) {
    event.viewTransition.finished.then(rideBack);
  } else {
    rideBack();
  }
});

window.addEventListener("pageshow", () => {
  if (!("onpagereveal" in window)) {
    rideBack();
  }
});
