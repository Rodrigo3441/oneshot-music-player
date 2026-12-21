// Volume slider
export const volumeRangeElement = document.getElementById("volume-range");
export const volumeCurrentLabel = document.getElementById("music-volume-number");

export function updateVolumeElements(newVolume) {
    volumeRangeElement.style.setProperty("--progress", `${newVolume}%`);
    volumeCurrentLabel.textContent = `${newVolume}%`
}