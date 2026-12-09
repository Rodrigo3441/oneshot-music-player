import {
    volumeCurrentLabel,
    volumeRangeElement,
    updateVolumeElements
} from "./playback-volume.js";

import {
    speedCurrentLabel,
    speedRangeElement,
    updateSpeedElements
} from "./playback-speed.js"

import {
    currentTrackTimeText,
    totalTrackTime,
    progressbarRangeElement,
    updateProgressbarElements
} from "./playback-progressbar.js"

import {
    renderActivePlaylist
} from "../playlist/render.js";

import { getFileType } from "./helpers.js"
import { showError } from "../error-handler.js";

import { saveCurrentPlaylist } from "../playlist/export.js";

// buttons that need to be updated
export const playPauseButtonElement = document.getElementById("play-button");

// Sprite elements
const lampImageElement = document.getElementById("lamp-image");
const gramophoneImageElement = document.getElementById("gramophone-image");
const nikoImageElement = document.getElementById("niko-image");

// Repeat button label
const repeatLabelElement = document.getElementById("repeat-label");

// Current track information
const trackNameElement = document.getElementById("track-name");
const musicSpeedNumberElement = document.getElementById("music-speed-number");
const musicVolumeNumberElement = document.getElementById("music-volume-number");

// Drag and drop area
const activePlaylistContainer = document.getElementById("active-playlist-scroll-container");


const audio = new Audio();
audio.preservesPitch = false;

export let currentPlaylist = [];
let currentTrackName = null;
let currentTrackIndex = -1;
let currentSpeed = 1;

let canRepeatCurrentSong = false;

let currentAudioURL = null;

let playbackErrorHandled = false;


audio.addEventListener("timeupdate", () => {
    currentTrackTimeText.textContent = formatTime(audio.currentTime);
    totalTrackTime.textContent = formatTime(audio.duration);

    let progress = (audio.currentTime / audio.duration) * Number(progressbarRangeElement.max);
    progress = Number.isNaN(progress) ? 0 : progress;

    updateProgressbarElements(progress);
})

audio.addEventListener("error", () => {
    handlePlaybackError(audio.error);
});

volumeRangeElement.addEventListener("input", () => {
    const newVolume = Number(volumeRangeElement.value);
    setVolume(newVolume);
})

speedRangeElement.addEventListener("input", () => {
    const newSpeed = Number(speedRangeElement.value);
    setSpeed(newSpeed);
})

progressbarRangeElement.addEventListener("input", () => {
    if (!Number.isFinite(audio.duration) || audio.duration <= 0) {
        return;
    }

    const progress = Number(progressbarRangeElement.value);
    audio.currentTime = (progress / Number(progressbarRangeElement.max)) * audio.duration;
});

audio.addEventListener("ended", () => {
    if (canRepeatCurrentSong) {
        audio.currentTime = 0;
        playAudio(false);
    } else if (currentTrackIndex === currentPlaylist.length - 1) {
        stopAudio();
    } else {
        currentTrackIndex++;
        renderActivePlaylist(currentPlaylist, currentTrackIndex);
        updateCurrentTrack(currentPlaylist[currentTrackIndex], false);
    }
})

activePlaylistContainer.addEventListener("dragover", (event) => {
    event.preventDefault();
});

function handlePlaybackError(error) {
    if (playbackErrorHandled) return;

    playbackErrorHandled = true;

    // console.error("Playback failed:", error);

    stopAudio();

    showError(
        "Playback Error",
        "The selected file could not be loaded or played."
    );
}

function formatTime(time) {
    if (!Number.isFinite(time)) {
        return "00:00";
    }

    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = Math.floor(time % 60);

    if (hours > 0) {
        return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }

    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function cleanCurrentAudioURL() {
    if (currentAudioURL !== null) {
        URL.revokeObjectURL(currentAudioURL);
    }
}

// change the sprites when the audio is playing
function audioPlaying() {
    lampImageElement.src = "assets/images/music-player/lamp-on.gif";
    gramophoneImageElement.src = "assets/images/music-player/gramophone-on.gif";

    const nikoPossibleElements = [
        "assets/images/music-player/niko1-on.gif",
        "assets/images/music-player/niko2-on.gif",
        "assets/images/music-player/niko3-on.gif"
    ];

    nikoImageElement.src = nikoPossibleElements[Math.floor(Math.random() * nikoPossibleElements.length)];
    playPauseButtonElement.style.maskImage = 'url("assets/images/buttons/action-buttons/pause.png")'
}

function stopAudio() {
    audio.pause();
    lampImageElement.src = "assets/images/music-player/lamp-off.gif";
    gramophoneImageElement.src = "assets/images/music-player/gramophone-off.gif";
    nikoImageElement.src = "assets/images/music-player/niko-off.gif"
    playPauseButtonElement.style.maskImage = 'url("assets/images/buttons/action-buttons/play.png")'
}

function updateAudioSource(selectedTrack) {
    cleanCurrentAudioURL();

    currentAudioURL = URL.createObjectURL(selectedTrack);
    audio.src = currentAudioURL;
    audio.playbackRate = currentSpeed;
}

function playAudio(updateSprites = true) {
    audio.play()
        .then(() => {
            playbackErrorHandled = false;

            if (updateSprites) {
                audioPlaying();
            }
        })
        .catch(error => {
            handlePlaybackError(error);
        });
}

function playSelectedTrack() {
    const selectedTrack = currentPlaylist[currentTrackIndex];

    if (!selectedTrack) {
        return;
    }

    updateAudioSource(selectedTrack);
    playAudio();
}

function updateCurrentTrack(selectedTrack, isAudioPaused) {
    playbackErrorHandled = false;
    trackNameElement.textContent = selectedTrack.name;
    updateAudioSource(selectedTrack);
    if (!isAudioPaused) {
        playAudio(false);
    }
}

function setVolume(newVolume) {
    audio.volume = newVolume / 100;
    updateVolumeElements(newVolume);
}

function setSpeed(newSpeed) {
    currentSpeed = newSpeed / 100;
    audio.playbackRate = currentSpeed;
    updateSpeedElements(newSpeed);
}

function startPlayingAfterFirstSongLoad() {
    if (currentTrackIndex === -1 && currentPlaylist.length > 0) {
        currentTrackIndex = 0;
        renderActivePlaylist(currentPlaylist, currentTrackIndex);
        currentTrackName = currentPlaylist[currentTrackIndex].name;
        trackNameElement.textContent = currentTrackName;

        playSelectedTrack();
    }
}

function validateSelectedFiles(files) {
    const supportedFiles = files.filter(file => getFileType(file) !== null);
    const rejectedFiles = files.length - supportedFiles.length;

    if (rejectedFiles > 0) {
        showError(
            "Unsupported Files",
            `${rejectedFiles} unsupported file(s) were rejected.`
        );
    }

    return supportedFiles;
}

export function selectSongButton() {
    const fileInput = document.createElement("input");

    fileInput.type = "file";
    fileInput.accept = "audio/*,.mid,.midi,.mp4";
    fileInput.multiple = true;

    fileInput.addEventListener("change", () => {
        const selectedFiles = Array.from(fileInput.files);
        const supportedFiles = validateSelectedFiles(selectedFiles);

        currentPlaylist.push(...supportedFiles);

        renderActivePlaylist(currentPlaylist, currentTrackIndex);

        startPlayingAfterFirstSongLoad();
    });

    fileInput.click();
}

export function selectFolderButton() {
    const folderInput = document.createElement("input");

    folderInput.type = "file";
    folderInput.webkitdirectory = true;
    folderInput.multiple = true;

    folderInput.addEventListener("change", () => {
        const selectedFiles = Array.from(folderInput.files);
        const supportedFiles = validateSelectedFiles(selectedFiles);

        currentPlaylist.push(...supportedFiles);

        renderActivePlaylist(currentPlaylist, currentTrackIndex);

        startPlayingAfterFirstSongLoad();
    })

    folderInput.click();
}

activePlaylistContainer.addEventListener("drop", (event) => {
    event.preventDefault();

    const droppedFiles = Array.from(event.dataTransfer.files);
    const supportedFiles = validateSelectedFiles(droppedFiles);

    if (supportedFiles.length === 0) {
        return;
    }

    currentPlaylist.push(...supportedFiles);

    renderActivePlaylist(currentPlaylist, currentTrackIndex);

    startPlayingAfterFirstSongLoad();
});

export function repeatButton() {
    if (canRepeatCurrentSong) {
        canRepeatCurrentSong = false;
        repeatLabelElement.src = "assets/images/buttons/action-buttons/repeat-off-label.png";
    } else {
        canRepeatCurrentSong = true;
        repeatLabelElement.src = "assets/images/buttons/action-buttons/repeat-on-label.png";
    }
}

export function stopButton() {
    audio.currentTime = 0;
    stopAudio();
}

export function playPauseButton() {
    if (currentTrackName === null) {
        return;
    }

    if (audio.paused) {
        playAudio();
    } else {
        stopAudio();
    }
}

export function backwardButton() {
    if (currentPlaylist.length === 0) {
        return;
    }

    if (currentTrackIndex > 0) {
        currentTrackIndex = (currentTrackIndex - 1) % currentPlaylist.length;
    } else {
        currentTrackIndex = (currentPlaylist.length - 1) % currentPlaylist.length;
    }

    renderActivePlaylist(currentPlaylist, currentTrackIndex);
    const selectedTrack = currentPlaylist[currentTrackIndex];

    if (!selectedTrack) {
        return;
    }

    updateCurrentTrack(selectedTrack, audio.paused);
}

export function rewindButton() {
    audio.currentTime = 0;
}

export function forwardButton() {
    if (currentPlaylist.length === 0) {
        return;
    }

    currentTrackIndex = (currentTrackIndex + 1) % currentPlaylist.length;
    renderActivePlaylist(currentPlaylist, currentTrackIndex);

    const selectedTrack = currentPlaylist[currentTrackIndex];

    if (!selectedTrack) {
        return;
    }

    updateCurrentTrack(selectedTrack, audio.paused);
}

// Volume bar functionality
export function increaseVolumeButton() {
    const currentVolume = Number(volumeRangeElement.value);
    const volumeStep = Number(volumeRangeElement.step);

    const newVolume = currentVolume + volumeStep;

    if (newVolume > 100) {
        return;
    }

    setVolume(newVolume);
    volumeRangeElement.value = newVolume;
}

export function decreaseVolumeButton() {
    const currentVolume = Number(volumeRangeElement.value);
    const volumeStep = Number(volumeRangeElement.step);

    const newVolume = currentVolume - volumeStep;

    if (newVolume < 0) {
        return;
    }

    setVolume(newVolume);
    volumeRangeElement.value = newVolume;
}



// Speed bar functionality
export function increaseSpeedButton() {
    const currentSpeed = Number(speedRangeElement.value);
    const speedStep = Number(speedRangeElement.step);

    const newSpeed = currentSpeed + speedStep;

    if (newSpeed > speedRangeElement.max) {
        return;
    }

    setSpeed(newSpeed);
    speedRangeElement.value = newSpeed;
}

export function decreaseSpeedButton() {
    const currentSpeed = Number(speedRangeElement.value);
    const speedStep = Number(speedRangeElement.step);

    const newSpeed = currentSpeed - speedStep;

    if (newSpeed < speedRangeElement.min) {
        return;
    }

    setSpeed(newSpeed);
    speedRangeElement.value = newSpeed;
}

export function cleanCurrentPlaylist() {
    if (currentPlaylist.length === 0) {
        return;
    }

    stopAudio();
    audio.removeAttribute("src");
    audio.load();

    cleanCurrentAudioURL();
    currentPlaylist = [];
    currentTrackIndex = -1;
    currentTrackName = null;
    trackNameElement.textContent = "---";

    updateProgressbarElements(0);
    renderActivePlaylist(currentPlaylist, currentTrackIndex);
}

export function showCreatePlaylistDialog() {
    if (currentPlaylist.length === 0) {
        showError(
            "Playlist Creation Error",
            "Cannot create an empty playlist"
        );

        return;
    }

    let playlistName = window.playlistStorage.openCreatePlaylistWindow();

    window.playlistStorage.onPlaylistNameReceived((name) => {
        saveCurrentPlaylist(name);
    });
}