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


const audio = new Audio();
audio.preservesPitch = false;

let currentTrackName = null;
let currentPlaylist = [];
let currentTrackIndex = -1;
let canRepeatCurrentSong = false;
let currentSpeed = 1;

let currentAudioURL = null;

audio.addEventListener("ended", () => {
    if (canRepeatCurrentSong) {
        audio.currentTime = 0;
        audio.play();
    } else if (currentTrackIndex === currentPlaylist.length - 1){
        audioStopped();
        audio.pause();
    }  else {
        currentTrackIndex++;
        updateCurrentTrack(currentPlaylist[currentTrackIndex], false); 
    }
})


// change the sprites when the audio is playing
function audioPlaying() {
    lampImageElement.src = "../assets/images/music-player/lamp-on.gif";
    gramophoneImageElement.src = "../assets/images/music-player/gramophone-on.gif";
    
    const nikoPossibleElements = [
        "../assets/images/music-player/niko1-on.gif",
        "../assets/images/music-player/niko2-on.gif",
        "../assets/images/music-player/niko3-on.gif"
    ];

    nikoImageElement.src = nikoPossibleElements[Math.floor(Math.random() * nikoPossibleElements.length)];
    playPauseButtonElement.style.maskImage = 'url("../assets/images/buttons/action-buttons/pause.png")'
}

function audioStopped() {
    lampImageElement.src = "../assets/images/music-player/lamp-off.gif";
    gramophoneImageElement.src = "../assets/images/music-player/gramophone-off.gif";
    nikoImageElement.src = "../assets/images/music-player/niko-off.gif"
    playPauseButtonElement.style.maskImage = 'url("../assets/images/buttons/action-buttons/play.png")'
}

function updateAudioSource(selectedTrack){
    if (currentAudioURL !== null){
        URL.revokeObjectURL(currentAudioURL);
    }

    currentAudioURL = URL.createObjectURL(selectedTrack);
    audio.src = currentAudioURL;
    audio.playbackRate = currentSpeed;
}

function playSelectedTrack() {
    const selectedTrack = currentPlaylist[currentTrackIndex];
    
    if (!selectedTrack) {
        return;
    }

    updateAudioSource(selectedTrack);
    audio.play();
    audioPlaying();
}

function updateCurrentTrack(selectedTrack, isAudioPaused){
    trackNameElement.textContent = selectedTrack.name;
    updateAudioSource(selectedTrack);
    if (!isAudioPaused) audio.play();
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

export function selectSongButton() {
    const fileInput = document.createElement("input");

    fileInput.type = "file";
    fileInput.accept = "audio/*";
    fileInput.multiple = true;

    fileInput.addEventListener("change", () => {
        const selectedFiles = Array.from(fileInput.files);
        currentPlaylist.push(...selectedFiles);

        if (currentTrackIndex === -1 && currentPlaylist.length > 0) {
            currentTrackIndex = 0;
            currentTrackName = currentPlaylist[currentTrackIndex].name;
            trackNameElement.textContent = currentTrackName;

            playSelectedTrack();
        }
    });

    fileInput.click(); 
}

export function selectFolderButton() {
}

export function repeatButton() {
    if (canRepeatCurrentSong) {
        canRepeatCurrentSong = false;
        repeatLabelElement.src = "../assets/images/buttons/action-buttons/repeat-off-label.png";
    } else {
        canRepeatCurrentSong = true;
        repeatLabelElement.src = "../assets/images/buttons/action-buttons/repeat-on-label.png";
    }
}

export function stopButton() {
    audio.currentTime = 0;
    audio.pause();
    audioStopped();
}

export function playPauseButton() {
    if (currentTrackName === null) {
        return;
    }

    if (audio.paused) {
        audio.play();
        audioPlaying();
    } else {
        audio.pause();
        audioStopped();
    }
}

export function backwardButton() {
    if (currentPlaylist.length === 0) {
        return;
    }

    if (currentTrackIndex > 0){
        currentTrackIndex = (currentTrackIndex - 1) % currentPlaylist.length;
    } else {
        currentTrackIndex = (currentPlaylist.length - 1) % currentPlaylist.length;
    }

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
    const selectedTrack = currentPlaylist[currentTrackIndex];

    if (!selectedTrack) {
        return;
    }
    
    updateCurrentTrack(selectedTrack, audio.paused);
}

// Volume bar functionality
export function increaseVolumeButton(){
    const currentVolume = Number(volumeRangeElement.value);
    const volumeStep = Number(volumeRangeElement.step);

    const newVolume = currentVolume + volumeStep;

    if (newVolume > 100){
        return;
    }

    setVolume(newVolume);
    volumeRangeElement.value = newVolume;
}

export function decreaseVolumeButton(){
    const currentVolume = Number(volumeRangeElement.value);
    const volumeStep = Number(volumeRangeElement.step);

    const newVolume = currentVolume - volumeStep;

    if (newVolume < 0){
        return;
    }

    setVolume(newVolume);
    volumeRangeElement.value = newVolume;
}

volumeRangeElement.addEventListener("input", () => {
    const newVolume = Number(volumeRangeElement.value);
    setVolume(newVolume);
})

// Speed bar functionality
export function increaseSpeedButton(){
    const currentSpeed = Number(speedRangeElement.value);
    const speedStep = Number(speedRangeElement.step);

    const newSpeed = currentSpeed + speedStep;

    if (newSpeed > speedRangeElement.max){
        return;
    }

    setSpeed(newSpeed);
    speedRangeElement.value = newSpeed;
}

export function decreaseSpeedButton(){
    const currentSpeed = Number(speedRangeElement.value);
    const speedStep = Number(speedRangeElement.step);

    const newSpeed = currentSpeed - speedStep;

    if (newSpeed < speedRangeElement.min){
        return;
    }

    setSpeed(newSpeed);
    speedRangeElement.value = newSpeed;
}

speedRangeElement.addEventListener("input", () => {
    const newSpeed = Number(speedRangeElement.value);
    setSpeed(newSpeed);
})