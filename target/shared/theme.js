const theme = localStorage.getItem("theme");
if (theme) document.documentElement.classList.add(`theme-${theme}`);

const bgPreview = localStorage.getItem("bg-preview");
if (bgPreview && bgPreview.startsWith("data:image/")) {
  const root = document.documentElement.style;
  root.backgroundImage = `url("${bgPreview}")`;
  root.backgroundSize = "cover";
  root.backgroundPosition = "50% 50%";
  root.backgroundRepeat = "no-repeat";
}
