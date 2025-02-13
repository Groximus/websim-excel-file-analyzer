/*
 * main.js
 * Application entry point and initialization.
 * Sets up event listeners, initializes components, and coordinates
 * the interaction between different modules of the application.
 */

import { fileProcessor } from './controllers/fileProcessor.js';
import { resultsHandler } from './controllers/resultsHandler.js';
import { ui } from './controllers/uiController.js';
import { updateCurrentDate } from './utils/dateUtils.js';
import { audioController } from './controllers/audioController.js';

// Make controllers globally available for HTML onclick handlers
// Ensure these are defined before any HTML elements try to access them
window.ui = ui;
window.resultsHandler = resultsHandler;
window.fileProcessor = fileProcessor;
window.audioController = audioController;

// Wait for DOM to be fully loaded before setting up event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Re-assign global objects to ensure they're available
    // This helps prevent timing issues where the HTML might try to access
    // these objects before they're fully initialized
    window.ui = ui;
    window.resultsHandler = resultsHandler;
    window.fileProcessor = fileProcessor;
    window.audioController = audioController;
    
    updateCurrentDate();
    
    // Set up date click handler
    const currentDate = document.getElementById('currentDate');
    if (currentDate) {
        currentDate.onclick = makeEditable;
    }
    
    // Set up audio
    const audio = document.getElementById('fireplaceAudio');
    if (audio) {
        audio.volume = 0.5;
    }
    
    // Set up volume control
    const volumeSlider = document.getElementById('volumeSlider');
    if (volumeSlider) {
        volumeSlider.addEventListener('input', function() {
            const audio = document.getElementById('fireplaceAudio');
            if (audio) {
                audio.volume = this.value / 100;
            }
        });
    }
    
    // Set up file input handler
    const fileInput = document.getElementById('fileInput');
    if (fileInput) {
        fileInput.addEventListener('change', (event) => fileProcessor.handleFileUpload(event));
    }
});

function makeEditable() {
    const dateDisplay = document.getElementById('currentDate');
    const currentValue = dateDisplay.textContent;
    
    const input = document.createElement('input');
    input.type = 'text';
    input.value = currentValue;
    input.className = 'date-input';
    input.maxLength = 6;
    
    dateDisplay.parentNode.replaceChild(input, dateDisplay);
    input.focus();
    
    input.addEventListener('blur', function() {
        const newValue = this.value.replace(/\D/g, '');
        if (newValue.length >= 5 && newValue.length <= 6) {
            const container = document.createElement('div');
            container.className = 'date-display';
            container.id = 'currentDate';
            container.textContent = newValue;
            container.onclick = makeEditable;
            this.parentNode.replaceChild(container, this);
        } else {
            alert('Please enter a valid 5 or 6-digit date (DMMYY or DDMMYY)');
            updateCurrentDate();
            const container = document.createElement('div');
            container.className = 'date-display';
            container.id = 'currentDate';
            container.textContent = dateDisplay.textContent;
            container.onclick = makeEditable;
            this.parentNode.replaceChild(container, this);
        }
    });
    
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            this.blur();
        }
    });
}

// Make these functions available globally
window.makeEditable = makeEditable;