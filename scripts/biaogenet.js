const sideMenu = document.getElementById("sideMenu");

function setDarkMode(enabled) {
  document.documentElement.classList.toggle("dark", enabled);
  localStorage.setItem("biaogeDarkMode", enabled ? "true" : "false");
}

function toggleDarkMode() {
  setDarkMode(!document.documentElement.classList.contains("dark"));
}

if (localStorage.getItem("biaogeDarkMode") === "true") {
  document.documentElement.classList.add("dark");
}

function setNoBlur(enabled) {
  document.documentElement.classList.toggle("no-blur", enabled);
  localStorage.setItem("biaogeNoBlur", enabled ? "true" : "false");
}

function toggleNoBlur() {
  setNoBlur(!document.documentElement.classList.contains("no-blur"));
}

function setNoAnimation(enabled) {
  document.documentElement.classList.toggle("no-animation", enabled);
  localStorage.setItem("biaogeNoAnimation", enabled ? "true" : "false");
}

function toggleNoAnimation() {
  setNoAnimation(!document.documentElement.classList.contains("no-animation"));
}

if (localStorage.getItem("biaogeNoBlur") === "true") {
  document.documentElement.classList.add("no-blur");
}

if (localStorage.getItem("biaogeNoAnimation") === "true") {
  document.documentElement.classList.add("no-animation");
}

const performanceStyle = document.createElement("style");
performanceStyle.textContent = `
  .no-blur *,
  .no-blur *::before,
  .no-blur *::after {
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
  }

  .no-animation *,
  .no-animation *::before,
  .no-animation *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
`;
document.head.appendChild(performanceStyle);

function OpenMenu() {
  sideMenu.classList.toggle("open");
}

function foldTop() {
  document.getElementById("container").classList.toggle("fold");
  document.getElementById("sideMenu").classList.remove("open");
}

document.querySelectorAll('#container .topimg').forEach(img => {
  img.onclick = foldTop;
});

fetch("https://biaogenet.qzz.io/menu.json")
  .then(r => r.json())
  .then(menu => {
    sideMenu.innerHTML = "";

    for (const [name, url] of Object.entries(menu)) {
      const a = document.createElement("a");
      a.href = url;
      a.textContent = name;
      sideMenu.appendChild(a);
    }
  })
  .catch(err => {
    sideMenu.innerHTML = "<a>選單載入失敗</a>";
    console.error(err);
  });
