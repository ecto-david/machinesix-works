const projects = document.querySelectorAll("template");
const nav = document.querySelector(".projects nav");
const view = document.querySelector(".projects section");
let category = "";
let list;

projects.forEach((project) => {
    if (project.dataset.category !== category) {
        category = project.dataset.category;

        const sign = document.createElement("h2");
        sign.textContent = category;
        
        list = document.createElement("ul");
        nav.append(sign, list);
    }
  const name = document.createElement("a");
    if (project.dataset.artists) {
    const artist = document.createElement("strong");
    artist.textContent = project.dataset.artists;
    name.append(artist, " / ");
  }
  name.append(project.dataset.title);
  name.href = `#${project.id}`;
    name.addEventListener("click", () => {
    if (window.innerWidth <= 900) {
      view.scrollIntoView({ behavior: "smooth" });
    }
  });

  const card = document.createElement("li");
  card.append(name);
  list.append(card);
});

function show() {
  const id = window.location.hash.slice(1);
const project = document.getElementById(id) || projects[0];
  view.replaceChildren(project.content.cloneNode(true));
  const links = document.querySelectorAll(".projects nav a");
links.forEach((link) => {
  link.setAttribute("aria-current", link.hash === `#${project.id}`);
});
}

show();
window.addEventListener("hashchange", show);