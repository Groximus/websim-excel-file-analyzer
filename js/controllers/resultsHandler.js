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
    async copyResults() {
        await audioController.playMusicIfNotPlaying();
        const resultsTable = document.getElementById('resultsTable');
        if (!resultsTable) return;
        
        const rows = Array.from(resultsTable.querySelectorAll('tr'));
        let copyText = '';
        
        rows.forEach(row => {
            const cells = Array.from(row.querySelectorAll('th, td'));
            copyText += cells.map(cell => cell.textContent).join(';') + '\n';
        });
        
        navigator.clipboard.writeText(copyText).then(() => {
            audioController.playMusicIfNotPlaying();
            const copyButton = document.querySelector('.results-container .button');
            if (copyButton) {
                copyButton.classList.add('glow');
                setTimeout(() => {
                    copyButton.classList.remove('glow');
                }, 1000);
            }
        }).catch(err => {
            console.error('Failed to copy results:', err);
        });
    }

    async eliminateDuplicates() {
        await audioController.playMusicIfNotPlaying();
        const duplicatesButton = document.querySelector('button[onclick="resultsHandler.eliminateDuplicates()"]');
        if (duplicatesButton) {
            duplicatesButton.classList.remove('blue-glow');
        }
        
        const resultsTable = document.getElementById('resultsTable');
        if (!resultsTable) return;
        
        const tbody = resultsTable.querySelector('tbody');
        if (!tbody) return;
        
        const rows = Array.from(tbody.querySelectorAll('tr'));
        const skuMap = new Map();
        
        importStats.duplicates = 0;
        
        rows.forEach(row => {
            if (!row.cells || row.cells.length < 3) return;
            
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

    async orderByPriority() {
        await audioController.playMusicIfNotPlaying();
        const orderButton = document.querySelector('button[onclick="resultsHandler.orderByPriority()"]');
        if (orderButton) {
            orderButton.classList.remove('blue-glow');
        }
        
        const resultsTable = document.getElementById('resultsTable');
        if (!resultsTable) return;
        
        const tbody = resultsTable.querySelector('tbody');
        if (!tbody) return;
        
        const rows = Array.from(tbody.querySelectorAll('tr'));
        
        rows.sort((a, b) => {
            if (!a.cells || !b.cells) return 0;
            
            const promoA = a.cells[1]?.textContent.toUpperCase().trim() || '';
            const promoB = b.cells[1]?.textContent.toUpperCase().trim() || '';
            const priorityA = promoPriority[promoA] || 0;
            const priorityB = promoPriority[promoB] || 0;
            return priorityB - priorityA;
        });
        
        tbody.innerHTML = '';
        rows.forEach(row => tbody.appendChild(row));
    }
}

export const resultsHandler = new ResultsHandler();