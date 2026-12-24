const releases = document.querySelectorAll(".release");
const search = document.querySelector(".search");
const nothing = document.querySelector(".nothing");

// ---------- 1. BUILD THE CARDS ----------

const makeButton = (word, link) => {
  const button = document.createElement("a");
  button.className = "button";
  button.textContent = word;
  if (link) {
    button.href = link;
    button.target = "_blank";
  } else {
    button.classList.add("off");
    button.setAttribute("role", "link");
    button.setAttribute("aria-disabled", "true");
  }
  return button;
};

releases.forEach((release, number) => {
  const data = release.dataset;

  const cover = document.createElement("img");
  cover.loading = "lazy";
  cover.src = `images/release-cover-arts/${data.cover}`;
  cover.alt = data.alt;

  const title = document.createElement("h2");
  title.textContent = data.title;

  const artist = document.createElement("p");
  artist.textContent = data.artist || "Machinesix";

  const listen = makeButton("listen", data.listen);
  const second = data.download
    ? makeButton("download", data.download)
    : makeButton("purchase", data.purchase);
  second.classList.add("second");

  const buttons = document.createElement("div");
  buttons.className = "buttons";
  buttons.append(listen, second);

  const card = document.createElement("div");
  card.className = "card";
  card.style.setProperty("--delay", `${number * -1.75}s`);
  card.append(cover, title, artist, buttons);
  release.append(card);

  // ---------- 2. TILT TOWARDS THE MOUSE ----------

  release.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const box = release.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    card.style.setProperty("--tilt-x", `${y * -14}deg`);
    card.style.setProperty("--tilt-y", `${x * 14}deg`);
  });

  release.addEventListener("pointerleave", () => {
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
  });

  release.addEventListener("pointerenter", (event) => {
    const box = release.getBoundingClientRect();
    shine(card, event.clientX > box.left + box.width / 2);
  });
});

// ---------- 3. THE GLINT ----------

const still = window.matchMedia("(prefers-reduced-motion: reduce)");
const dots = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];
const glint = document.createElement("canvas");
const pen = glint.getContext("2d");
const speed = 480;
const half = 14;
const slant = 0.4;
let frame;

function shine(card, fromRight) {
  if (still.matches) return;
  cancelAnimationFrame(frame);

  glint.width = Math.ceil(card.offsetWidth / 4);
  glint.height = Math.ceil(card.offsetHeight / 4);
  const width = glint.width;
  const height = glint.height;
  const picture = pen.createImageData(width, height);
  const distance = width + height * slant + half * 2;
  let start;
  card.append(glint);

  const paint = (now) => {
    start ??= now;
    const progress = (now - start) / speed;
    if (progress >= 1) {
      glint.remove();
      return;
    }

    const travel = (fromRight ? 1 - progress : progress) * distance - half;
    let spot = 0;
    for (let y = 0; y < height; y++) {
      const middle = travel - y * slant;
      for (let x = 0; x < width; x++) {
        const bright = 1 - Math.abs(x - middle) / half;
        const limit = (dots[y % 4][x % 4] + 0.5) / 16;
        const white = bright > 0.45;
        picture.data[spot] = white ? 255 : 116;
        picture.data[spot + 1] = white ? 255 : 206;
        picture.data[spot + 2] = white ? 255 : 225;
        picture.data[spot + 3] = bright * 0.9 > limit ? 204 : 0;
        spot += 4;
      }
    }
    pen.putImageData(picture, 0, 0);
    frame = requestAnimationFrame(paint);
  };
  frame = requestAnimationFrame(paint);
}

// ---------- 4. SEARCH ----------

search.addEventListener("input", () => {
  const words = search.value.toLowerCase().split(" ");
  let found = 0;

  releases.forEach((release) => {
    const { title, artist = "Machinesix", tags = "" } = release.dataset;
    const text = `${title} ${artist} ${tags}`.toLowerCase();
    const match = words.every((word) => text.includes(word));
    release.hidden = !match;
    if (match) found++;
  });

  nothing.hidden = found > 0;
});
