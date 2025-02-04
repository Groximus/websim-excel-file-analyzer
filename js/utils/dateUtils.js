/*
 * dateUtils.js
 * Utility functions for date handling and manipulation.
 * Provides functionality for parsing dates in DMMYY or DDMMYY format
 * and updating the current date display in the UI.
 */

export function parseDateValue(dateValue) {
    if (!dateValue) return null;
    dateValue = dateValue.toString().trim();
    let day, month, year;

    if (dateValue.length === 5) {
        day = parseInt(dateValue.substring(0, 1), 10);
        month = parseInt(dateValue.substring(1, 3), 10) - 1;
        year = 2000 + parseInt(dateValue.substring(3, 5), 10);
    } else if (dateValue.length === 6) {
        day = parseInt(dateValue.substring(0, 2), 10);
        month = parseInt(dateValue.substring(2, 4), 10) - 1;
        year = 2000 + parseInt(dateValue.substring(4, 6), 10);
    } else {
        return null;
    }

    return new Date(year, month, day);
}

export function updateCurrentDate() {
    const now = new Date();
    const day = now.getDate();
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const year = now.getFullYear().toString().slice(-2);
    const formattedDate = `${day}${month}${year}`;
    document.getElementById('currentDate').textContent = formattedDate;
}