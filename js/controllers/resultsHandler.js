/*
 * resultsHandler.js
 * Manages operations on the processed results.
 * Handles operations like duplicate elimination, priority-based sorting,
 * and copying results to clipboard.
 */

import { promoPriority } from '../config/constants.js';
import { audioController } from './audioController.js';
import { importStats } from '../models/stats.js';
import { ui } from './uiController.js';

class ResultsHandler {
    copyResults() {
        const resultsTable = document.getElementById('resultsTable');
        const rows = Array.from(resultsTable.querySelectorAll('tr'));
        let copyText = '';
        
        rows.forEach(row => {
            const cells = Array.from(row.querySelectorAll('th, td'));
            copyText += cells.map(cell => cell.textContent).join(';') + '\n';
        });
        
        navigator.clipboard.writeText(copyText).then(() => {
            audioController.playMusicIfNotPlaying();
            const copyButton = document.querySelector('.results-container .button');
            copyButton.classList.add('glow');
            setTimeout(() => {
                copyButton.classList.remove('glow');
            }, 1000);
        }).catch(err => {
            console.error('Failed to copy results:', err);
        });
    }

    eliminateDuplicates() {
        audioController.playMusicIfNotPlaying();
        document.querySelector('button[onclick="resultsHandler.eliminateDuplicates()"]').classList.remove('blue-glow');
        
        const resultsTable = document.getElementById('resultsTable');
        const tbody = resultsTable.querySelector('tbody');
        const rows = Array.from(tbody.querySelectorAll('tr'));
        const skuMap = new Map();
        
        importStats.duplicates = 0;
        
        rows.forEach(row => {
            const sku = row.cells[0].textContent;
            const promo = row.cells[1].textContent;
            const promoComunidad = row.cells[2].textContent;
            
            if (skuMap.has(sku)) {
                importStats.duplicates++;
                const [existingPromo, existingPromoComunidad] = skuMap.get(sku);
                const existingPriority = promoPriority[existingPromo] || 0;
                const newPriority = promoPriority[promo] || 0;
                
                if (newPriority > existingPriority) {
                    skuMap.set(sku, [promo, promoComunidad]);
                }
            } else {
                skuMap.set(sku, [promo, promoComunidad]);
            }
        });
        
        ui.updateTableWithDeduplicated(skuMap);
    }

    orderByPriority() {
        audioController.playMusicIfNotPlaying();
        document.querySelector('button[onclick="resultsHandler.orderByPriority()"]').classList.remove('blue-glow');
        
        const resultsTable = document.getElementById('resultsTable');
        const tbody = resultsTable.querySelector('tbody');
        const rows = Array.from(tbody.querySelectorAll('tr'));
        
        rows.sort((a, b) => {
            const promoA = a.cells[1].textContent.toUpperCase().trim();
            const promoB = b.cells[1].textContent.toUpperCase().trim();
            const priorityA = promoPriority[promoA] || 0;
            const priorityB = promoPriority[promoB] || 0;
            return priorityB - priorityA;
        });
        
        tbody.innerHTML = '';
        rows.forEach(row => tbody.appendChild(row));
    }
}

export const resultsHandler = new ResultsHandler();