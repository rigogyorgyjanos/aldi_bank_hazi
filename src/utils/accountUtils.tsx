/**
 * Generate random digits of array with given lenght
 */
const generateRandomDigits = (length: number): string => {
    return Array.from({ length }, () => Math.floor(Math.random() * 10)).join('');
};

/**
 * Generate an account number based on given account type
 * Normal: 555-xxxxxxx-xx
 * Savings: 666-xxxxxxx-xx
 */
export const generateAccountNumber = (type: 'NORMAL' | 'SAVINGS'): string => {
    const prefix = type === 'NORMAL' ? '555' : '666';
    const middle = generateRandomDigits(7);
    const suffix = generateRandomDigits(2);

    return `${prefix}-${middle}-${suffix}`;
};