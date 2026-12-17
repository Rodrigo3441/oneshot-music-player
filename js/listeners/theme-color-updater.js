window.settings.onThemeColorUpdate((themeColor) => {
    document.documentElement.style.setProperty(
        "--theme-color",
        themeColor
    );
});