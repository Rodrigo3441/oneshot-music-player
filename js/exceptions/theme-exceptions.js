import { 
    availableThemes
} from "../configuration/available-themes.js";

export function handleInvalidThemeConfiguration() {
    window.settings.updateThemeColor(availableThemes[0].color, 0);

    window.errorControls.showError(
        "Theme Configuration Error",
        "The saved theme configuration is invalid or unavailable. The default theme has been restored."
    );
}