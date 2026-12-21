import {
    volumeCurrentLabel,
    volumeRangeElement,
    updateVolumeElements
} from "./style-elements/playback-volume.js";

import {
    speedCurrentLabel,
    speedRangeElement,
    updateSpeedElements
} from "./style-elements/playback-speed.js"

import {
    currentTrackTimeText,
    totalTrackTime,
    progressbarRangeElement,
    updateProgressbarElements
} from "./style-elements/playback-progressbar.js"

import {
    changeSpritesToPlayingAudio,
    changeSpritesToStoppedAudio 
} from "./style-elements/playback-sprites.js";

import {
    changeRepeatButtonLabelToOff,
    changeRepeatButtonLabelToOn
} from "./style-elements/playback-repeat-button.js";

import { 
    handleEmptyPlaylistSavingError,
    handlePlaybackError,
    handleUnsupportedFilesError
 } from "../exceptions/player-exceptions.js";

import {
    getPlaylist,
    setPlaylist,
    getPlaylistLength,
    appendNewTrackIntoPlaylist,
    getCurrentTrack,
    getCurrentTrackIndex,
    setCurrentTrackIndex,
    increaseCurrentTrackIndex,
    decreaseCurrentTrackIndex,
    getCurrentSpeed,
    setCurrentSpeed,
    getCurrentTrackName,
    setCanRepeatCurrentTrack,
    canRepeatCurrentTrack
} from "./playlist-state.js";

import { getFileType } from "./helpers.js"
import { renderActivePlaylist } from "../playlist/render.js";
import { saveCurrentPlaylist } from "../playlist/export.js";

// Current track information
const trackNameElement = document.getElementById("track-name");
const musicSpeedNumberElement = document.getElementById("music-speed-number");
const musicVolumeNumberElement = document.getElementById("music-volume-number");

// Drag and drop area
const activePlaylistContainer = document.getElementById("active-playlist-scroll-container");

const audio = new Audio();
audio.preservesPitch = false;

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
    playbackError(audio.error);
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
    if (canRepeatCurrentTrack()) {
        audio.currentTime = 0;
        playAudio(false);
    } else if (getCurrentTrackIndex() === getPlaylistLength() - 1) {
        audio.pause();
        changeSpritesToStoppedAudio();
    } else {
        increaseCurrentTrackIndex();
        renderActivePlaylist(getPlaylist(), getCurrentTrackIndex());
        updateCurrentTrack(getCurrentTrack(), false);
    }
})

activePlaylistContainer.addEventListener("dragover", (event) => {
    event.preventDefault();
});

function playbackError(error) {
    if (playbackErrorHandled) return;

    playbackErrorHandled = true;

    audio.pause();
    changeSpritesToStoppedAudio();

    handlePlaybackError();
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

function updateAudioSource(selectedTrack) {
    cleanCurrentAudioURL();

    currentAudioURL = URL.createObjectURL(selectedTrack);
    audio.src = currentAudioURL;
    audio.playbackRate = getCurrentSpeed();
}

function playAudio(updateSprites = true) {
    audio.play()
        .then(() => {
            playbackErrorHandled = false;

            if (updateSprites) {
                changeSpritesToPlayingAudio();
            }
        })
        .catch(error => {
            playbackError(error);
        });
}

function playSelectedTrack() {
    const selectedTrack = getCurrentTrack();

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
    setCurrentSpeed(newSpeed / 100);
    audio.playbackRate = getCurrentSpeed();
    updateSpeedElements(newSpeed);
}

function startPlayingAfterFirstSongLoad() {
    if (getCurrentTrackIndex() === -1 && getPlaylistLength() > 0) {
        setCurrentTrackIndex(0);
        renderActivePlaylist(getPlaylist(), getCurrentTrackIndex());
        trackNameElement.textContent = getCurrentTrackName();

        playSelectedTrack();
    }
}

function validateSelectedFiles(files) {
    const supportedFiles = files.filter(file => getFileType(file) !== null);
    const rejectedFiles = files.length - supportedFiles.length;

    if (rejectedFiles > 0) {
        handleUnsupportedFilesError(rejectedFiles);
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

        appendNewTrackIntoPlaylist(supportedFiles)

        renderActivePlaylist(getPlaylist(), getCurrentTrackIndex());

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

        appendNewTrackIntoPlaylist(supportedFiles)

        renderActivePlaylist(getPlaylist(), getCurrentTrackIndex());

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

    appendNewTrackIntoPlaylist(supportedFiles)

    renderActivePlaylist(getPlaylist(), getCurrentTrackIndex());

    startPlayingAfterFirstSongLoad();
});

export function repeatButton() {
    if (canRepeatCurrentTrack()) {
        setCanRepeatCurrentTrack(false);
        changeRepeatButtonLabelToOff();
    } else {
        setCanRepeatCurrentTrack(true);
        changeRepeatButtonLabelToOn();
    }
}

export function stopButton() {
    audio.currentTime = 0;
    audio.pause();
    changeSpritesToStoppedAudio();
}

export function playPauseButton() {
    if (getCurrentTrackName() === null) {
        return;
    }

    if (audio.paused) {
        playAudio();
    } else {
        audio.pause();
        changeSpritesToStoppedAudio();
    }
}

export function rewindButton() {
    audio.currentTime = 0;
}

export function backwardButton() {
    if (getPlaylistLength() === 0) {
        return;
    }

    decreaseCurrentTrackIndex();
    renderActivePlaylist(getPlaylist(), getCurrentTrackIndex());
    
    const selectedTrack = getCurrentTrack();

    if (!selectedTrack) {
        return;
    }

    updateCurrentTrack(selectedTrack, audio.paused);
}

export function forwardButton() {
    if (getPlaylistLength() === 0) {
        return;
    }

    increaseCurrentTrackIndex();
    renderActivePlaylist(getPlaylist(), getCurrentTrackIndex());

    const selectedTrack = getCurrentTrack();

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
    if (getPlaylistLength() === 0) {
        return;
    }

    audio.pause();
    changeSpritesToStoppedAudio();
    audio.removeAttribute("src");
    audio.load();

    cleanCurrentAudioURL();

    setPlaylist([]);
    setCurrentTrackIndex(-1);
    currentTrackIndex = -1;

    trackNameElement.textContent = "---";

    updateProgressbarElements(0);
    renderActivePlaylist(getPlaylist(), getCurrentTrackIndex());
}

export function showCreatePlaylistDialog() {
    if (getPlaylistLength() === 0) {
        handleEmptyPlaylistSavingError();

        return;
    }

    let playlistName = window.playlistStorage.openCreatePlaylistWindow();

    window.playlistStorage.onPlaylistNameReceived((name) => {
        saveCurrentPlaylist(name);
    });
}