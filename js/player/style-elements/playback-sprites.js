// Sprite elements
const lampImageElement = document.getElementById("lamp-image");
const gramophoneImageElement = document.getElementById("gramophone-image");
const nikoImageElement = document.getElementById("niko-image");

// buttons that need to be updated
export const playPauseButtonElement = document.getElementById("play-button");

// change the sprites when the audio is playing
export function changeSpritesToPlayingAudio() {
    lampImageElement.src = "assets/images/music-player/lamp-on.gif";
    gramophoneImageElement.src = "assets/images/music-player/gramophone-on.gif";

    const nikoPossibleElements = [
        "assets/images/music-player/niko1-on.gif",
        "assets/images/music-player/niko2-on.gif",
        "assets/images/music-player/niko3-on.gif"
    ];

    nikoImageElement.src = nikoPossibleElements[Math.floor(Math.random() * nikoPossibleElements.length)];
    playPauseButtonElement.style.maskImage = 'url("assets/images/buttons/action-buttons/pause.png")';
}

// change the sprites when the audio is stopped
export function changeSpritesToStoppedAudio() {
    lampImageElement.src = "assets/images/music-player/lamp-off.gif";
    gramophoneImageElement.src = "assets/images/music-player/gramophone-off.gif";
    nikoImageElement.src = "assets/images/music-player/niko-off.gif";
    playPauseButtonElement.style.maskImage = 'url("assets/images/buttons/action-buttons/play.png")';
}