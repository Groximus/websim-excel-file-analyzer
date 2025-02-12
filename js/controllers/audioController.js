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

        // Set up audio element when controller is instantiated
        document.addEventListener('DOMContentLoaded', () => {
            const audio = document.getElementById('fireplaceAudio');
            if (audio) {
                audio.loop = true; // Ensure loop is set
                audio.volume = 0.5; // Set initial volume
            }
        });
    }

    async toggleAudio() {
        const audio = document.getElementById('fireplaceAudio');
        const toggleButton = document.getElementById('audioToggle');
        
        if (!audio || !toggleButton) return;
        
        try {
            if (this.isPlaying) {
                if (this.playPromise) {
                    await this.playPromise;
                }
                audio.pause();
                toggleButton.textContent = 'Play Music';
                this.isPlaying = false;
            } else {
                await this.playMusicIfNotPlaying();
            }
        } catch (error) {
            console.error('Error toggling audio:', error);
        }
    }

    async playMusicIfNotPlaying() {
        const audio = document.getElementById('fireplaceAudio');
        const toggleButton = document.getElementById('audioToggle');
        
        if (!audio || !toggleButton || this.isPlaying) return;

        try {
            // Reset the audio to start if it was previously paused
            if (audio.currentTime > 0) {
                audio.currentTime = 0;
            }
            
            this.playPromise = audio.play();
            await this.playPromise;
            toggleButton.textContent = 'Pause Music';
            this.isPlaying = true;
        } catch (error) {
            console.error('Error playing audio:', error);
            this.isPlaying = false;
        }
    }
}

export const audioController = new AudioController();