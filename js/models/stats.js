/*
 * stats.js
 * Data model for tracking import statistics.
 * Maintains counts of successful and failed imports,
 * as well as tracking duplicates and results by worksheet.
 */

class ImportStats {
    constructor() {
        this.reset();
    }

    reset() {
        this.successful = {
            total: 0,
            bySheet: {}
        };
        this.failed = {
            outsideDate: 0,
            noPromo: 0
        };
        this.duplicates = 0;
    }
}

export const importStats = new ImportStats();