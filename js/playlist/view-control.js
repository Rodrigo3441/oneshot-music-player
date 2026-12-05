export const playlistButtonElement = document.getElementById("playlist-button");

const mainPlayerContainer = document.getElementById("main-player-container");
const playlistContainer = document.getElementById("playlist-container");

let isPlaylistViewVisible = false;

export function togglePlayerPlaylistView() {
    if (isPlaylistViewVisible) {
        isPlaylistViewVisible = false;

        mainPlayerContainer.style.display = "block";
        playlistContainer.style.display = "none";

        console.log("going back to player");
    } else {
        isPlaylistViewVisible = true;

        mainPlayerContainer.style.display = "none";
        playlistContainer.style.display = "block";

        console.log("Showing availabe playlists");
    }
}