document.addEventListener("click", async (event) => {
  const button = event.target.closest(".copy");
  if (!button) return;
  await navigator.clipboard.writeText(button.dataset.link);
  button.textContent = "copied!";
  setTimeout(() => {
    button.textContent = "copy link";
  }, 2000);
});
