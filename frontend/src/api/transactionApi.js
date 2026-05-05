import axiosClient from './axiosClient';

const transactionApi = {
    getAll: (params) => axiosClient.get('/transactions', { params }),
    getById: (id) => axiosClient.get(`/transactions/${id}`),
    create: (data) => axiosClient.post('/transactions', data),
    delete: (id) => axiosClient.delete(`/transactions/${id}`),
};

export default transactionApi;
