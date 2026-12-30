const site = "https://machinesix.works";
const longest = 100;

const feed = document.querySelector(".feed");
const blueprint = feed.querySelector("template");
const message = document.querySelector(".message");

// ---------- 1. BUILD ONE POST ----------

const buildPost = (post) => {
  const copy = blueprint.content.cloneNode(true);
  const link = site + post.url;

  const day = new Date(`${post.date}T12:00`);
  copy.querySelector(".day").textContent = day.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
  copy.querySelector(".year").textContent = day.getFullYear();

  const title = copy.querySelector("h2 a");
  title.textContent = post.title;
  title.href = link;

  copy.querySelector(".copy").dataset.link = link;

  const cover = copy.querySelector(".cover");
  if (post.cover) {
    cover.src = post.cover;
  } else {
    cover.remove();
  }

  // ---------- 2. SHORT OR LONG? ----------

  const body = copy.querySelector(".body");
  body.innerHTML = post.body;

  const words = body.textContent.trim().split(/\s+/).length;
  const paragraphs = [...body.querySelectorAll("p")];
  const opening = paragraphs.find((p) => p.textContent.trim());
  const more = copy.querySelector(".button");

  if (words > longest && opening) {
    body.replaceChildren(opening);
    more.href = link;
  } else {
    more.remove();
  }

  return copy;
};

// ---------- 3. FETCH THE LIST AND FILL THE PAGE ----------

const loadPosts = async () => {
  try {
    const answer = await fetch(`${site}/posts.json`, { cache: "no-cache" });
    if (!answer.ok) throw new Error(`posts.json gave ${answer.status}`);
    const posts = await answer.json();
    feed.append(...posts.map(buildPost));
    message.textContent = posts.length ? "" : "No posts yet.";
  } catch (error) {
    console.error(error);
    message.textContent = "The posts couldn't load. Try refreshing the page.";
  }
};

loadPosts();
