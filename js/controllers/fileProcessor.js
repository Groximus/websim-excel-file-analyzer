/*
 * fileProcessor.js
 * Handles all file processing operations including Excel file reading and parsing.
 * Processes worksheets, validates dates, and extracts promotion information.
 * Coordinates with other controllers to update UI and track statistics.
 */

import { parseDateValue } from '../utils/dateUtils.js';
import { transformPromoValue, getCategories } from '../utils/promoUtils.js';
import { audioController } from './audioController.js';
import { importStats } from '../models/stats.js';
import { ui } from './uiController.js';
import { promoPriority } from '../config/constants.js';

class FileProcessor {
    constructor() {
        this.workbook = null;
    }

    handleFileUpload(event) {
        const file = event.target.files[0];
        const reader = new FileReader();
        
        reader.onload = (e) => {
            const data = new Uint8Array(e.target.result);
            this.workbook = XLSX.read(data, { type: 'array' });
            document.getElementById('analyzeBtn').disabled = false;
            importStats.reset();
        };
        
        reader.readAsArrayBuffer(file);
    }

    async analyzeFile() {
        if (!this.workbook) return;
        
        audioController.playMusicIfNotPlaying();
        const currentDateText = document.getElementById('currentDate').textContent;
        const currentDate = parseDateValue(currentDateText);
        
        if (!currentDate) {
            alert('Please enter a valid current date.');
            return;
        }
        
        ui.showProgress();
        const results = await this.processWorkbook(currentDate);
        ui.displayResults(results);
    }

    async processWorkbook(currentDate) {
        const results = [];
        let progress = 0;
        
        for (let sheetName of this.workbook.SheetNames) {
            const sheet = this.workbook.Sheets[sheetName];
            const data = XLSX.utils.sheet_to_json(sheet, { header: 'A' });
            importStats.successful.bySheet[sheetName] = 0;
            
            for (let i = 1; i < data.length; i++) {
                const row = data[i];
                if (!row['C']) continue;
                
                const startDate = parseDateValue(row['A']);
                const endDate = parseDateValue(row['B']);
                const promoValue = row['D'];
                
                if (startDate && endDate && currentDate >= startDate && currentDate <= endDate) {
                    if (promoValue) {
                        const transformedPromo = transformPromoValue(promoValue);
                        const normalizedPromoKey = String(transformedPromo).toUpperCase().trim();
                        const isApprovedPromo = Object.prototype.hasOwnProperty.call(promoPriority, normalizedPromoKey);

                        if (isApprovedPromo) {
                            results.push({
                                sku: row['C'],
                                promociones: transformedPromo,
                                categories: getCategories(transformedPromo)
                            });
                            importStats.successful.bySheet[sheetName]++;
                            importStats.successful.total++;
                        } else {
                            // Promo value exists but is not in the approved list
                            importStats.failed.noPromo++;
                        }
                    } else {
                        importStats.failed.noPromo++;
                    }
                } else {
                    importStats.failed.outsideDate++;
                }
                
                progress = (i / (data.length - 1)) * 100;
                ui.updateProgress(progress);
                await new Promise(resolve => setTimeout(resolve, 10));
            }
        }
        
        return results;
    }
}

export const fileProcessor = new FileProcessor();