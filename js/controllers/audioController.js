/*
 * audioController.js
 * Manages audio playback functionality in the application.
 * Controls background music playback, volume adjustment,
 * and audio state management.
 */

class AudioController {
    constructor() {
        this.isPlaying = false;
        this.playPromise = null;
    }

    async toggleAudio() {
        const audio = document.getElementById('fireplaceAudio');
        const toggleButton = document.getElementById('audioToggle');
        
        try {
            if (this.isPlaying) {
                if (this.playPromise) {
                    await this.playPromise;
                }
                audio.pause();
                toggleButton.textContent = 'Play Music';
            } else {
                this.playPromise = audio.play();
                await this.playPromise;
                toggleButton.textContent = 'Pause Music';
            }
            this.isPlaying = !this.isPlaying;
        } catch (error) {
            console.error('Error toggling audio:', error);
        }
    }

    async playMusicIfNotPlaying() {
        if (!this.isPlaying) {
            const audio = document.getElementById('fireplaceAudio');
            const toggleButton = document.getElementById('audioToggle');
            try {
                this.playPromise = audio.play();
                await this.playPromise;
                toggleButton.textContent = 'Pause Music';
                this.isPlaying = true;
            } catch (error) {
                console.error('Error playing audio:', error);
            }
        }
    }
}

export const audioController = new AudioController();