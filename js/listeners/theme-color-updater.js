import { 
    availableThemes
} from "../configuration/available-themes.js";

import {
    handleInvalidThemeConfiguration
} from "../exceptions/theme-exceptions.js";

window.settings.onThemeColorUpdate((themeIndex) => {

    try {
        document.documentElement.style.setProperty(
            "--theme-color",
            availableThemes[themeIndex].color
        );
    } catch (error) {
        if (themeIndex >= availableThemes.length ||
            themeIndex < 0 ||
            !Number.isInteger(themeIndex)
        ) {
            handleInvalidThemeConfiguration();
        }
        
    }
});