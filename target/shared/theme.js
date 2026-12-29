const theme = localStorage.getItem("theme");
if (theme) document.documentElement.classList.add(`theme-${theme}`);

const bgPreview = localStorage.getItem("bg-preview");
const root = document.documentElement.style;
root.backgroundImage =
  bgPreview && bgPreview.startsWith("data:image/")
    ? `url("${bgPreview}")`
    : 'url("/wallpaper.png")';
root.backgroundSize = "cover";
root.backgroundPosition = "50% 50%";
root.backgroundRepeat = "no-repeat";
