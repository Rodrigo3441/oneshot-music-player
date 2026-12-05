// functions
import {
    selectFolderButton,
    selectSongButton,
    repeatButton,
    stopButton,
    playPauseButton,
    rewindButton,
    backwardButton,
    forwardButton,
    increaseVolumeButton,
    decreaseVolumeButton,
    increaseSpeedButton,
    decreaseSpeedButton
} from "../player/track-control.js";

// buttons
import {
    playPauseButtonElement
} from "../player/track-control.js";

import {
  playlistButtonElement,
  togglePlayerPlaylistView
} from "../playlist/view-control.js"

// Track selection buttons
const selectFolderButtonElement = document.getElementById("add-folder-button");
const selectSongButtonElement = document.getElementById("add-song-button");

// Playback action buttons
const stopButtonElement = document.getElementById("stop-music-button");
const repeatButtonElement = document.getElementById("repeat-button");
const rewindButtonElement = document.getElementById("reset-button");

// Track navigation buttons
const backwardButtonElement = document.getElementById("backward-button");
const forwardButtonElement = document.getElementById("forward-button");

// Volume buttons
const increaseVolumeButtonElement = document.getElementById("increase-volume-button");
const decreaseVolumeButtonElement = document.getElementById("decrease-volume-button");

// Playback speed buttons
const increaseSpeedButtonElement = document.getElementById("increase-speed-button");
const decreaseSpeedButtonElement = document.getElementById("decrease-speed-button");

playlistButtonElement.addEventListener("click", togglePlayerPlaylistView);
selectFolderButtonElement.addEventListener("click", selectFolderButton);
selectSongButtonElement.addEventListener("click", selectSongButton);
playPauseButtonElement.addEventListener("click", playPauseButton);
stopButtonElement.addEventListener("click", stopButton);
rewindButtonElement.addEventListener("click", rewindButton);
repeatButtonElement.addEventListener("click", repeatButton);

forwardButtonElement.addEventListener("click", forwardButton);
backwardButtonElement.addEventListener("click", backwardButton);

// volume and speed action buttons
let holdInterval; 

// Increase Volume
increaseVolumeButtonElement.addEventListener("pointerdown", () => {
  increaseVolumeButton(); // Trigger immediately on initial press
  holdInterval = setInterval(increaseVolumeButton, 100); // Keep repeating every 100ms while held
});

// Decrease Volume
decreaseVolumeButtonElement.addEventListener("pointerdown", () => {
  decreaseVolumeButton(); // Trigger immediately on initial press
  holdInterval = setInterval(decreaseVolumeButton, 100); // Keep repeating every 100ms while held
});

// Increase Speed
increaseSpeedButtonElement.addEventListener("pointerdown", () => {
  increaseSpeedButton();
  holdInterval = setInterval(increaseSpeedButton, 100);
});

// Decrease Speed
decreaseSpeedButtonElement.addEventListener("pointerdown", () => {
  decreaseSpeedButton();
  holdInterval = setInterval(decreaseSpeedButton, 100);
});

// Stop both when released
window.addEventListener("pointerup", () => clearInterval(holdInterval));



