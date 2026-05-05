export const formatCurrency = (value) => {
    if (!value) return '0';
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
    }).format(value);
};

export const parseCurrency = (displayValue) => {
    if (!displayValue) return 0;
    // Remove non-digit characters except for minus sign if needed
    const numberString = displayValue.toString().replace(/[^0-9-]/g, '');
    return parseInt(numberString, 10) || 0;
};
