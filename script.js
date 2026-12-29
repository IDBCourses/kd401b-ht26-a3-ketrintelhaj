const themeToggle = document.getElementById("themeToggle");
const colorTheme = document.getElementById("color-theme");

themeToggle.addEventListener("click", function () {
  if (colorTheme.getAttribute("href") === ".") {
    colorTheme.setAttribute("href", "style-dark.css");
  } else {
    colorTheme.setAttribute("href", ".");
  }
});

const readingButton = document.getElementById("reading-toggle");
const readingStylesheet = document.getElementById("reading-stylesheet");

readingButton.addEventListener("click", function () {
  if (readingStylesheet.getAttribute("href") === ".") {
    readingStylesheet.setAttribute("href", "reading-mode.css");
    readingButton.textContent = "Normal mode";
  } else {
    readingStylesheet.setAttribute("href", ".");
    readingButton.textContent = "Reading mode";
  }
});
