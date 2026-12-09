import { currentPlaylist } from "../player/track-control.js";

function normalizePlaylist(playlist) {
    return playlist.map((entry) => ({
        name: entry.name,
        path: window.playlistStorage.getFilePath(entry)
    }));
}

function createPlaylistFile(name) {
    const playlistData = {
        id: crypto.randomUUID(),
        name: name,
        tracks: normalizePlaylist(currentPlaylist)
    };

    return playlistData;
}

export async function saveCurrentPlaylist(name) {
    const playlistData = createPlaylistFile(name);

    await window.playlistStorage.savePlaylist(playlistData);
}

