const { getCurrentThemeIndex } = require('../configuration/theme-state');

function applyWindowTheme(window) {
    window.webContents.on('did-finish-load', () => {
        window.webContents.send(
            'window:updateThemeColor',
            getCurrentThemeIndex()
        );
    });
}

module.exports = { applyWindowTheme };