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

document.addEventListener('DOMContentLoaded', function () {
    updateCurrentDate();
    document.getElementById('currentDate').onclick = makeEditable;
    
    const audio = document.getElementById('fireplaceAudio');
    audio.volume = 0.5;
    
    const volumeSlider = document.getElementById('volumeSlider');
    volumeSlider.addEventListener('input', function () {
        const audio = document.getElementById('fireplaceAudio');
        audio.volume = this.value / 100;
    });
    
    const fileInput = document.getElementById('fileInput');
    fileInput.addEventListener('change', (event) => fileProcessor.handleFileUpload(event));
    
    window.onclick = function (event) {
        const reportModal = document.getElementById('reportModal');
        const instructionsModal = document.getElementById('instructionsModal');
        if (event.target === reportModal) {
            reportModal.style.display = "none";
        }
        if (event.target === instructionsModal) {
            instructionsModal.style.display = "none";
        }
    };
    
    // Make global functions available
    window.analyzeFile = () => fileProcessor.analyzeFile();
    window.showReport = () => ui.showReport();
    window.showInstructions = () => ui.showInstructions();
    window.eliminateDuplicates = () => resultsHandler.eliminateDuplicates();
    window.orderByPriority = () => resultsHandler.orderByPriority();
    window.copyResults = () => resultsHandler.copyResults();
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