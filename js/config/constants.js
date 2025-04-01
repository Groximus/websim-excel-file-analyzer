/*
 * constants.js
 * Defines configuration constants for the application.
 * Currently contains the promotion priority mapping used for sorting and comparing
 * different types of promotions. The higher the number, the higher the priority.
 */

export const promoPriority = {
    '60%': 18,
    '55%': 17,
    '2x1': 16,
    '2X1': 15,
    '50%': 14,
    '45%': 13,
    '2da80': 12,
    '40%': 11,
    '2da70': 10,
    '35%': 9,
    '3x2': 8,
    '2da60': 7,
    '30%': 6,
    '2da50': 5,
    '25%': 4,
    '4X3': 3,
    '20%': 2,
    '15%': 1,
    '10%': 0,
    '5%': -1
};