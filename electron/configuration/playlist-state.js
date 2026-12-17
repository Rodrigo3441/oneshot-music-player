let playlistsPath;

function setPlaylistsPath(path) {
    playlistsPath = path;
}

function getPlaylistsPath() {
    return playlistsPath;
}

module.exports = {
    setPlaylistsPath,
    getPlaylistsPath
};