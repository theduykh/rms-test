import axiosClient from './axiosClient';

const partnerApi = {
    getAll: () => axiosClient.get('/partners'),
    getDebts: () => axiosClient.get('/partners/debt-summary'),
    getById: (id) => axiosClient.get(`/partners/${id}`),
    create: (data) => axiosClient.post('/partners', data),
    update: (id, data) => axiosClient.put(`/partners/${id}`, data),
    delete: (id) => axiosClient.delete(`/partners/${id}`),
};

export default partnerApi;
