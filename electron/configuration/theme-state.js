let currentThemeColor = "#9665fc";
let currentThemeIndex = 0;

function setCurrentThemeColor(color) {
    currentThemeColor = color;
}

function getCurrentThemeColor() {
    return currentThemeColor;
}

function setCurrentThemeIndex(index) {
    currentThemeIndex = index;
}

function getCurrentThemeIndex() {
    return currentThemeIndex;
}

module.exports = {
    setCurrentThemeColor,
    getCurrentThemeColor,
    setCurrentThemeIndex,
    getCurrentThemeIndex
};