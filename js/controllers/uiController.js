/*
 * uiController.js
 * Main UI controller that handles all user interface interactions and updates.
 * Manages progress bars, results display, modal windows, and button highlighting.
 * Acts as a central hub for coordinating visual updates across the application.
 */

import { audioController } from './audioController.js';
import { importStats } from '../models/stats.js';
import { getCategories } from '../utils/promoUtils.js';

class UIController {
    constructor() {
        // Initialize modal elements reference on class instantiation
        document.addEventListener('DOMContentLoaded', () => {
            this.reportModal = document.getElementById('reportModal');
            this.reportContent = document.getElementById('reportContent');
            this.instructionsModal = document.getElementById('instructionsModal');
            
            // Set up modal click handlers
            window.onclick = (event) => {
                if (event.target === this.reportModal) {
                    this.reportModal.style.display = "none";
                }
                if (event.target === this.instructionsModal) {
                    this.instructionsModal.style.display = "none";
                }
            };
        });
    }

    async showProgress() {
        await audioController.playMusicIfNotPlaying();
        const progressContainer = document.getElementById('progressContainer');
        const resultsContainer = document.getElementById('resultsContainer');
        const resultsTable = document.getElementById('resultsTable');
        const tbody = resultsTable?.querySelector('tbody');
        
        if (progressContainer) progressContainer.style.display = 'block';
        if (resultsContainer) resultsContainer.style.display = 'none';
        if (tbody) tbody.innerHTML = '';
    }

    updateProgress(progress) {
        const progressBar = document.getElementById('progressBar');
        progressBar.style.width = progress + '%';
    }

    displayResults(results) {
        const progressContainer = document.getElementById('progressContainer');
        const resultsContainer = document.getElementById('resultsContainer');
        const resultsTable = document.getElementById('resultsTable');
        const tbody = resultsTable.querySelector('tbody');
        
        results.forEach(result => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${result.sku || ''}</td>
                <td>${result.promociones || ''}</td>
                <td>${result.promociones_comunidad || ''}</td>
                <td>${result.categories || ''}</td>
            `;
            tbody.appendChild(tr);
        });
        
        progressContainer.style.display = 'none';
        resultsContainer.style.display = 'block';
        
        // Add a small delay to ensure all elements are rendered
        setTimeout(() => this.highlightButtons(), 100);
    }

    highlightButtons() {
        const duplicatesBtn = document.querySelector('button[onclick="resultsHandler.eliminateDuplicates()"]');
        const orderBtn = document.querySelector('button[onclick="resultsHandler.orderByPriority()"]');
        const reportBtn = document.querySelector('.float-button[onclick="ui.showReport()"]');
        
        // Only add glow effect if the buttons exist
        if (duplicatesBtn) {
            duplicatesBtn.classList.add('blue-glow');
        }
        if (orderBtn) {
            orderBtn.classList.add('blue-glow');
        }
        if (reportBtn) {
            reportBtn.classList.add('blue-glow');
        }
    }

    async showReport() {
        await audioController.playMusicIfNotPlaying();
        if (!this.reportModal || !this.reportContent) {
            console.error('Report modal elements not found');
            return;
        }

        const reportBtn = document.querySelector('.float-button[onclick="ui.showReport()"]');
        if (reportBtn) {
            reportBtn.classList.remove('blue-glow');
        }
        
        let reportHTML = `
            <div class="report-section">
                <h3>Successful Imports</h3>
                <p>Total matches: ${importStats.successful.total}</p>
                <h4>Matches by Sheet:</h4>
                <ul>
        `;
        
        for (let sheet in importStats.successful.bySheet) {
            reportHTML += `<li>${sheet}: ${importStats.successful.bySheet[sheet]} rows</li>`;
        }
        
        reportHTML += `
                </ul>
            </div>
            <div class="report-section">
                <h3>Failed Imports</h3>
                <p>Rows outside current date: ${importStats.failed.outsideDate}</p>
                <p>No promo found: ${importStats.failed.noPromo}</p>
                <p>Duplicated SKUs found: ${importStats.duplicates}</p>
            </div>
        `;
        
        this.reportContent.innerHTML = reportHTML;
        this.reportModal.style.display = "block";
    }

    async showInstructions() {
        await audioController.playMusicIfNotPlaying();
        if (!this.instructionsModal) {
            console.error('Instructions modal element not found');
            return;
        }
        this.instructionsModal.style.display = "block";
    }

    updateTableWithDeduplicated(skuMap) {
        const tbody = document.getElementById('resultsTable').querySelector('tbody');
        tbody.innerHTML = '';
        
        skuMap.forEach(([promo, promoComunidad], sku) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${sku}</td>
                <td>${promo}</td>
                <td>${promoComunidad}</td>
                <td>${getCategories(promo, promoComunidad)}</td>
            `;
            tbody.appendChild(tr);
        });
        
        if (this.reportModal && this.reportModal.style.display === 'block') {
            this.showReport();
        }
    }
}

export const ui = new UIController();