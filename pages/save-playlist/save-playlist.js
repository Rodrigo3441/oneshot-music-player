const playlistNameInput = document.getElementById("playlist-name-input");

const closeButton = document.getElementById("close-button");
const cancelButton = document.getElementById("cancel-button");
const okayButton = document.getElementById("okay-button");

// Button events
closeButton.addEventListener("click", closeDialog);
cancelButton.addEventListener("click", closeDialog);
okayButton.addEventListener("click", confirmPlaylistCreation);

function closeDialog(){
    window.windowControls.close();
}

// Save playlist
async function confirmPlaylistCreation() {
    const playlistName = playlistNameInput.value.trim() || "Untitled playlist";

    okayButton.disabled = true;

    window.playlistStorage.submitPlaylistName(playlistName);
    window.windowControls.close();
}

// Allow Enter to confirm
playlistNameInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        confirmPlaylistCreation();
    }
});

// Focus the input automatically
playlistNameInput.focus();
