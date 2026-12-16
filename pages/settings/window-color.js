import {
    availableThemes
} from "../../js/configuration/available-themes.js";


const previousColorButton = document.getElementById("previous-color-button");
const windowColorPreview = document.getElementById("window-color-preview");
const nextColorButton = document.getElementById("next-color-button");

let currentThemeIndex = await window.settings.getCurrentThemeIndex();
windowColorPreview.textContent = availableThemes[currentThemeIndex].name;

nextColorButton.addEventListener("click", getNextThemeColor);
previousColorButton.addEventListener("click", getPreviousThemeColor);


function updateTheme() {
    windowColorPreview.textContent = availableThemes[currentThemeIndex].name;
    window.settings.updateThemeColor(availableThemes[currentThemeIndex].color, currentThemeIndex);
}

function getNextThemeColor() {
    currentThemeIndex = (currentThemeIndex + 1) % availableThemes.length;
    updateTheme();
}

function getPreviousThemeColor() {
    currentThemeIndex = currentThemeIndex === 0 ? availableThemes.length - 1 : currentThemeIndex - 1;
    updateTheme();
}

