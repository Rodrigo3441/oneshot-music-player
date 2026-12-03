// Title bar buttons
const helpButtonElement = document.getElementById("info-button");
const minimizeButtonElement = document.getElementById("minimize-button");
const closeButtonElement = document.getElementById("close-button");

helpButtonElement.addEventListener("click", helpButton);

function helpButton() {
    alert("This is a music player application that allows you to play audio tracks. You can add tracks, control playback speed and volume, and manage your playlist. Enjoy your music!");
}

function minimizeButton() {
}

function closeButton() {
}