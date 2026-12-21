// elements to update the respective time
export const currentTrackTimeText = document.getElementById("current-track-time");
export const totalTrackTime = document.getElementById("total-track-time");
export const progressbarRangeElement = document.getElementById("progressbar-range");

export function updateProgressbarElements(progress) {
    const percentageNormalizedProgress = progress / 1000

    progressbarRangeElement.style.setProperty("--progress", `${percentageNormalizedProgress}%`);
    progressbarRangeElement.value = progress;
}