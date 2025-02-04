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
    showProgress() {
        const progressContainer = document.getElementById('progressContainer');
        const resultsContainer = document.getElementById('resultsContainer');
        const resultsTable = document.getElementById('resultsTable');
        const tbody = resultsTable.querySelector('tbody');
        
        progressContainer.style.display = 'block';
        resultsContainer.style.display = 'none';
        tbody.innerHTML = '';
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
        
        this.highlightButtons();
    }

    highlightButtons() {
        const duplicatesBtn = document.querySelector('button[onclick="resultsHandler.eliminateDuplicates()"]');
        const orderBtn = document.querySelector('button[onclick="resultsHandler.orderByPriority()"]');
        const reportBtn = document.querySelector('.float-button[onclick="ui.showReport()"]');
        
        duplicatesBtn.classList.add('blue-glow');
        orderBtn.classList.add('blue-glow');
        reportBtn.classList.add('blue-glow');
    }

    showReport() {
        audioController.playMusicIfNotPlaying();
        document.querySelector('.float-button[onclick="ui.showReport()"]').classList.remove('blue-glow');
        
        const modal = document.getElementById('reportModal');
        const reportContent = document.getElementById('reportContent');
        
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
        
        reportContent.innerHTML = reportHTML;
        modal.style.display = "block";
    }

    showInstructions() {
        audioController.playMusicIfNotPlaying();
        const modal = document.getElementById('instructionsModal');
        modal.style.display = "block";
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
        
        if (document.getElementById('reportModal').style.display === 'block') {
            this.showReport();
        }
    }
}

export const ui = new UIController();