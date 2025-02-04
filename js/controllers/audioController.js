/*
 * audioController.js
 * Manages audio playback functionality in the application.
 * Controls background music playback, volume adjustment,
 * and audio state management.
 */

class AudioController {
    constructor() {
        this.isPlaying = false;
    }

    toggleAudio() {
        const audio = document.getElementById('fireplaceAudio');
        const toggleButton = document.getElementById('audioToggle');
        
        if (this.isPlaying) {
            audio.pause();
            toggleButton.textContent = 'Play Music';
        } else {
            audio.play();
            toggleButton.textContent = 'Pause Music';
        }
        this.isPlaying = !this.isPlaying;
    }

    playMusicIfNotPlaying() {
        if (!this.isPlaying) {
            const audio = document.getElementById('fireplaceAudio');
            const toggleButton = document.getElementById('audioToggle');
            audio.play();
            toggleButton.textContent = 'Pause Music';
            this.isPlaying = true;
        }
    }
}

export const audioController = new AudioController();