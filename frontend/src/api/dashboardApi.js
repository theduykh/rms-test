import axiosClient from './axiosClient';

const dashboardApi = {
    getStats: (branchId) => {
        return axiosClient.get('/dashboard/stats', {
            params: { branchId }
        });
    }
};

export default dashboardApi;
