// Playback speed slider
export const speedRangeElement = document.getElementById("speed-range");
export const speedCurrentLabel = document.getElementById("music-speed-number");

export function updateSpeedElements(newSpeed) {
    const normalizedNewSpeed = (
        (newSpeed - speedRangeElement.min) / (speedRangeElement.max - speedRangeElement.min)
    ) * 100;
    speedRangeElement.style.setProperty("--progress", `${normalizedNewSpeed}%`);
    speedCurrentLabel.textContent = `${newSpeed}%`
}