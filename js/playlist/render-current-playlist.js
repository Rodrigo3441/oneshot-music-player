const activePlaylistTable = document.getElementById("active-playlist-section");

export function renderActivePlaylist(playlist, currentIndex) {
    // Clear previous entries
    activePlaylistTable.innerHTML = "";

    // Generate a row for each track
    playlist.forEach((track, index) => {
        const row = document.createElement("tr");
        console.log("Track index:", index);
        console.log("Current track index:", currentIndex);          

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