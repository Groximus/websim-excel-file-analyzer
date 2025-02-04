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