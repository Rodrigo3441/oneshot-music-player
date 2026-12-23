const activePlaylistTable = document.getElementById("active-playlist-section");

export function renderActivePlaylist(playlist, currentIndex) {
    // Clear previous entries
    activePlaylistTable.innerHTML = "";

    if (playlist.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        const message = document.createElement("p");

        message.textContent = "Drag items here to create a playlist";

        cell.colSpan = 2; // Adjust according to your table columns
        cell.appendChild(message);
        row.appendChild(cell);

        activePlaylistTable.appendChild(row);
        return;
    }
    

    // Generate a row for each track
    playlist.forEach((track, index) => {
        const row = document.createElement("tr");       

        // Highlight the current track
        if (index === currentIndex) {
            row.classList.add("active-playlist-track-playing");
        }

        // Track icon
        const iconCell = document.createElement("td");
        iconCell.classList.add("active-playlist-track-icon");

        // Track name
        const nameCell = document.createElement("td");
        nameCell.classList.add("active-playlist-track-name");
        nameCell.textContent = track.name;

        // Assemble row
        row.appendChild(iconCell);
        row.appendChild(nameCell);

        activePlaylistTable.appendChild(row);
    });
}

export async function renderSavedPlaylists() {
    const playlists = await window.playlistStorage.getSavedPlaylists();
    console.log(JSON.stringify(playlists));
}