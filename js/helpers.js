const AUDIO_EXTENSIONS = new Set([
    "mp3", "wav", "m4a", "ogg", "mp4"
]);

const MIDI_EXTENSIONS = new Set([
    "mid", "midi"
]);


export function getFileType(file) {
    const extension = file.name.split(".").pop().toLowerCase();

    if (AUDIO_EXTENSIONS.has(extension)) {
        return "audio";
    }

    if (MIDI_EXTENSIONS.has(extension)) {
        return "midi";
    }

    return null;
}