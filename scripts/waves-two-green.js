const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
canvas.width = Math.ceil(window.innerWidth / 4);
canvas.height = Math.ceil(window.innerHeight / 4);
ctx.fillStyle = "#255631";
const bayer = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];
let time = 0;
const draw = () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let y = 0; y < Math.ceil(window.innerHeight / 4); y++) {
    for (let x = 0; x < Math.ceil(window.innerWidth / 4); x++) {
      const bright = Math.sin(x / 30 + time + Math.sin(y / 45) * 2) / 2 + 0.5;
      const limit = (bayer[y % 4][x % 4] + 0.5) / 16;
      if (limit < bright) {
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }
  time += 0.004;
};
setInterval(draw, 100);
