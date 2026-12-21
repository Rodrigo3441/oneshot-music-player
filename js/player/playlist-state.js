/* 
    this script is meant to represent the current active playlist on the music player

    it stores playlist-related variables:

    playlist(list): the current active playlist with multiple tracks
    currentTrackName(str): the current track name being played by the music player
    currentTrackIndex(int): the current track index being played, it always between 0 and len(playlist)
    currentSpeed(float): the current speed used by the music player
    canRepeatCurrentSong(bool): a flag to say if the current song will be repeated or not
*/

let playlist = [];
let currentTrackIndex = -1;
let currentSpeed = 1;
let canRepeatCurrentSong = false;

// playlist-related getters and setters
export function getPlaylist() {
    return playlist;
}

export function setPlaylist(newPlaylist) {
    playlist = newPlaylist;
}

export function getPlaylistLength() {
    return playlist.length;
}

export function appendNewTrackIntoPlaylist(newTracks) {
    playlist.push(...newTracks);
}

// track information getters and setters
export function getCurrentTrackIndex() {
    return currentTrackIndex;
}

export function setCurrentTrackIndex(newIndex) {
    currentTrackIndex = newIndex;
}

// next and previous track methods
export function increaseCurrentTrackIndex() {
    currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
}

export function decreaseCurrentTrackIndex() {
    if (currentTrackIndex > 0) {
        currentTrackIndex = (currentTrackIndex - 1) % playlist.length;
    } else {
        currentTrackIndex = (getPlaylistLength() - 1) % playlist.length;
    }
}

// speed-related getters and setters
export function getCurrentSpeed(){
    return currentSpeed;
}

export function setCurrentSpeed(newSpeed){
    currentSpeed = newSpeed;
}

// current track getter

export function getCurrentTrack() {
    return playlist[currentTrackIndex];
}

// current track name getter
export function getCurrentTrackName(){
    return playlist[currentTrackIndex].name;
}

// can repeat current song flag getters and setters
export function setCanRepeatCurrentTrack(newFlag) {
    canRepeatCurrentSong = newFlag;
}

export function canRepeatCurrentTrack() {
    return canRepeatCurrentSong;
}

