// Title bar buttons
const helpButtonElement = document.getElementById("info-button");
const minimizeButtonElement = document.getElementById("minimize-button");
const closeButtonElement = document.getElementById("close-button");


minimizeButtonElement.addEventListener("click", () => {
    window.windowControls.minimize();
});

closeButtonElement.addEventListener("click", () => {
    window.windowControls.close();
})

helpButtonElement.addEventListener("click", () => {
    window.settings.showSettings();
})


function minimizeButton() {
}

function closeButton() {
}