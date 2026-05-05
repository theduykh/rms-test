import axiosClient from './axiosClient';

const reportApi = {
    getBalance: (params) => axiosClient.get('/reports/balance', { params }),
    getBankTransfer: (params) => axiosClient.get('/reports/bank-transfer', { params }),
    getDebt: (params) => axiosClient.get('/reports/debt', { params }),
    getPnl: (params) => axiosClient.get('/reports/pnl', { params }),
    getDebtAging: (params) => axiosClient.get('/reports/debt-aging', { params }),
    getShiftDiscrepancy: (params) => axiosClient.get('/reports/shift-discrepancy', { params }),
};

export default reportApi;
