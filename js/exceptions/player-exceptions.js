export function handlePlaybackError() {
    window.errorControls.showError(
        "Playback Error",
        "The selected file could not be loaded or played."
    );
}

export function handleEmptyPlaylistSavingError() {
    window.errorControls.showError(
        "Playlist Creation Error",
        "Cannot create an empty playlist"
    );
}

export function handleUnsupportedFilesError(rejectedFiles) {
    window.errorControls.showError(
        "Unsupported Files",
        `${rejectedFiles} unsupported file(s) were rejected.`
    );
}