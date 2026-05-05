import axiosClient from './axiosClient';

const branchApi = {
    getAll: () => axiosClient.get('/branches'),
    getMyBranches: () => axiosClient.get('/branches/my-branches'),
    getById: (id) => axiosClient.get(`/branches/${id}`),
    create: (data) => axiosClient.post('/branches', data),
    update: (id, data) => axiosClient.put(`/branches/${id}`, data),
    delete: (id) => axiosClient.delete(`/branches/${id}`),
};

export default branchApi;
