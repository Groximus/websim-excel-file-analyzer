/*
 * audioController.js
 * Manages audio playback functionality in the application.
 * Controls background music playback, volume adjustment,
 * and audio state management.
 */

class AudioController {
    constructor() {
        this.isPlaying = false;
        this.audio = null;

        // Set up audio element when controller is instantiated
        document.addEventListener('DOMContentLoaded', () => {
            this.audio = document.getElementById('fireplaceAudio');
            if (this.audio) {
                this.audio.loop = true;
                this.audio.volume = 0.5;
            }
            
            // Set up volume control
            const volumeSlider = document.getElementById('volumeSlider');
            if (volumeSlider) {
                volumeSlider.addEventListener('input', () => {
                    if (this.audio) {
                        this.audio.volume = volumeSlider.value / 100;
                    }
                });
            }
        });
    }

    async toggleAudio() {
        if (!this.audio) {
            this.audio = document.getElementById('fireplaceAudio');
            if (!this.audio) return;
        }

        const toggleButton = document.getElementById('audioToggle');
        if (!toggleButton) return;

        try {
            if (this.isPlaying) {
                this.audio.pause();
                toggleButton.textContent = 'Play Music';
                this.isPlaying = false;
            } else {
                await this.audio.play();
                toggleButton.textContent = 'Pause Music';
                this.isPlaying = true;
            }
        } catch (error) {
            console.error('Error toggling audio:', error);
        }
    }

    async playMusicIfNotPlaying() {
        if (!this.audio) {
            this.audio = document.getElementById('fireplaceAudio');
            if (!this.audio) return;
        }

        if (this.isPlaying) return;

        const toggleButton = document.getElementById('audioToggle');
        
        try {
            await this.audio.play();
            if (toggleButton) {
                toggleButton.textContent = 'Pause Music';
            }
            this.isPlaying = true;
        } catch (error) {
            console.error('Error playing audio:', error);
            this.isPlaying = false;
        }
    }
}

export const audioController = new AudioController();