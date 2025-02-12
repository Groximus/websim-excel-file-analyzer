/*
 * audioController.js
 * Manages YouTube video playback functionality in the application.
 * Controls background music playback, volume adjustment,
 * and audio state management using YouTube iframe API.
 */

class AudioController {
    constructor() {
        this.isPlaying = false;
        this.player = null;
        
        // Initialize YouTube player when API is ready
        window.onYouTubeIframeAPIReady = () => {
            const playerDiv = document.getElementById('player');
            if (!playerDiv) return;
            
            this.player = new YT.Player('player', {
                height: '0',
                width: '0',
                videoId: '6jVHREdafT8',
                playerVars: {
                    'autoplay': 0,
                    'controls': 0,
                    'loop': 1,
                    'playlist': '6jVHREdafT8' // Required for looping
                },
                events: {
                    'onReady': this.onPlayerReady.bind(this),
                    'onStateChange': this.onPlayerStateChange.bind(this)
                }
            });
        };

        // Set up volume control after DOM is loaded
        document.addEventListener('DOMContentLoaded', () => {
            const volumeSlider = document.getElementById('volumeSlider');
            if (volumeSlider) {
                volumeSlider.value = 50; // Set initial volume
                volumeSlider.addEventListener('input', () => {
                    if (this.player && this.player.setVolume) {
                        this.player.setVolume(volumeSlider.value);
                    }
                });
            }
        });
    }

    onPlayerReady(event) {
        // Set initial volume
        const volumeSlider = document.getElementById('volumeSlider');
        if (volumeSlider && this.player) {
            this.player.setVolume(volumeSlider.value);
        }
    }

    onPlayerStateChange(event) {
        // Update isPlaying state based on player state
        this.isPlaying = event.data === YT.PlayerState.PLAYING;
        
        // Update button text
        const toggleButton = document.getElementById('audioToggle');
        if (toggleButton) {
            toggleButton.textContent = this.isPlaying ? 'Pause Music' : 'Play Music';
        }
    }

    async toggleAudio() {
        if (!this.player) return;

        try {
            if (this.isPlaying) {
                this.player.pauseVideo();
            } else {
                this.player.playVideo();
            }
        } catch (error) {
            console.error('Error toggling audio:', error);
        }
    }

    async playMusicIfNotPlaying() {
        if (!this.player) return;
        
        try {
            if (!this.isPlaying) {
                this.player.playVideo();
            }
        } catch (error) {
            console.error('Error playing audio:', error);
        }
    }
}

export const audioController = new AudioController();