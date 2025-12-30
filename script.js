/* ===============================
   CONSTANTS
================================ */
const DEFAULT_IMAGE =
    "https://project-files.picsart.com/project_files/06fa3cab-194f-432f-b986-b9e4c2487c0f.png?type=webp&to=min&r=1600";

/* ===============================
   ELEMENT REFERENCES
================================ */
const timeEl = document.getElementById("time");
const statusBar = document.getElementById("statusBar");

const uploadArea = document.getElementById("uploadArea");
const fileInput = document.getElementById("fileInput");
const previewImage = document.getElementById("previewImage");
const fullscreenBtn = document.getElementById("fullscreenBtn");
const defaultBtn = document.getElementById("defaultBtn");

const settingsBtn = document.getElementById("settingsBtn");
const settingsPanel = document.getElementById("settingsPanel");

const uiSwitch = document.getElementById("uiSwitch");
const themeSwitch = document.getElementById("themeSwitch");
const clockSwitch = document.getElementById("clockSwitch");
const musicSwitch = document.getElementById("musicSwitch");

/* ===============================
   CLOCK
================================ */
let is12Hour = false;

function updateTime() {
    const now = new Date();
    let h = now.getHours();
    const m = now.getMinutes().toString().padStart(2, "0");

    if (is12Hour) h = h % 12 || 12;

    timeEl.textContent = h.toString().padStart(2, "0") + ":" + m;
}

updateTime();
setInterval(updateTime, 1000);

/* ===============================
   IMAGE HANDLING
================================ */
function showImage(src) {
    previewImage.src = src;
    previewImage.style.display = "block";
    fullscreenBtn.style.display = "block";

    const uploadText = document.querySelector(".upload-text");
    if (uploadText) uploadText.style.display = "none";
}

/* click upload box → open file picker */
uploadArea.addEventListener("click", () => {
    fileInput.click();
});

/* file chosen */
fileInput.addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => showImage(reader.result);
    reader.readAsDataURL(file);
});

/* use default ONLY */
defaultBtn.addEventListener("click", e => {
    e.stopPropagation(); // prevents uploadArea click
    showImage(DEFAULT_IMAGE);
});

/* fullscreen */
fullscreenBtn.addEventListener("click", () => {
    if (previewImage.requestFullscreen) {
        previewImage.requestFullscreen();
    }
});

/* ===============================
   SETTINGS PANEL
================================ */
settingsBtn.addEventListener("click", () => {
    settingsPanel.classList.toggle("show");
});

/* ===============================
   SWITCHES
================================ */

/* UI position */
uiSwitch.addEventListener("click", () => {
    uiSwitch.classList.toggle("on");
    statusBar.style.flexDirection =
        uiSwitch.classList.contains("on") ? "row-reverse" : "row";
});

/* light / dark */
themeSwitch.addEventListener("click", () => {
    themeSwitch.classList.toggle("on");
    document.body.classList.toggle("light");
});

/* 12 / 24 hour */
clockSwitch.addEventListener("click", () => {
    clockSwitch.classList.toggle("on");
    is12Hour = clockSwitch.classList.contains("on");
    updateTime();
});

/* bg music (placeholder toggle) */
musicSwitch.addEventListener("click", () => {
    musicSwitch.classList.toggle("on");
});
