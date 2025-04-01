/*
 * promoUtils.js
 * Utility functions for handling promotion-related operations.
 * Provides functionality for transforming promotion values to standard format
 * and determining categories based on promotion types.
 */

export function transformPromoValue(value) {
    if (!value) return '';
    
    let strValue = String(value).toUpperCase().trim();
    
    if (!isNaN(value) && value.toString().length === 2) {
        return value + '%';
    }

    const rules = {
        '10% DTO.': '10%',
        '15% DTO.': '15%',
        '20% DTO.': '20%',
        '25% DTO.': '25%',
        '30% DTO.': '30%',
        '35% DTO.': '35%',
        '40% DTO.': '40%',
        '45% DTO.': '45%',
        '50% DTO.': '50%',
        '55% DTO.': '55%',
        '60% DTO.': '60%',
        '5% DTO.': '5%',
        '0.05': '5%',
        '5%': '5%',
        '0.1': '10%',
        '0.15': '15%',
        '0.2': '20%',
        '0.25': '25%',
        '0.3': '30%',
        '0.35': '35%',
        '0.4': '40%',
        '0.45': '45%',
        '0.5': '50%',
        '0.55': '55%',
        '0.6': '60%',
        '2DA AL 70%': '2da70',
        '2DA AL 60%': '2da60',
        '2DA AL 50%': '2da50',
        '2DA AL 80%': '2da80',
        '2DO AL 70%': '2da70',
        '2DO AL 60%': '2da60',
        '2DO AL 50%': '2da50',
        '2DO AL 80%': '2da80'
    };

    for (let key in rules) {
        if (strValue === key) {
            return rules[key];
        }
    }
    
    return value;
}

export function getCategories(promociones, promocionesComunidad) {
    let categories = [];
    if (String(promociones).toUpperCase().trim() === '2X1') {
        categories.push('default category/ofertas/especial 2x1');
    }
    if (promocionesComunidad && String(promocionesComunidad).trim()) {
        categories.push('default category/comunidad central mas');
    }
    return categories.join(', ');
}