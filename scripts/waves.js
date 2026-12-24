const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
let picture;
const fit = () => {
  canvas.width = Math.ceil(window.innerWidth / 4);
  canvas.height = Math.ceil(window.innerHeight / 4);
  picture = ctx.createImageData(canvas.width, canvas.height);
};
fit();
const bayer = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];
const greens = [
  [14, 34, 18],
  [22, 51, 28],
  [29, 68, 38],
  [37, 86, 49],
];
const draw = () => {
  const time = Date.now() / 25000;
  let spot = 0;
  for (let y = 0; y < canvas.height; y++) {
    const sway = Math.sin(y / 45) * 2;
    for (let x = 0; x < canvas.width; x++) {
      const bright = Math.sin(x / 30 + time + sway) / 2 + 0.5;
      const limit = (bayer[y % 4][x % 4] + 0.5) / 16;
      const level = Math.floor(bright * 3 + limit);
      const green = greens[level];
      picture.data[spot] = green[0];
      picture.data[spot + 1] = green[1];
      picture.data[spot + 2] = green[2];
      picture.data[spot + 3] = 255;
      spot += 4;
    }
  }
  ctx.putImageData(picture, 0, 0);
};
draw();
setInterval(draw, 100);
window.addEventListener("resize", () => {
  fit();
  draw();
});
window.addEventListener("pageshow", draw);