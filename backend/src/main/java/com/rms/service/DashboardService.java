package com.rms.service;

import com.rms.dto.response.DashboardResponse;

public interface DashboardService {
    DashboardResponse getStats(Long branchId);
}
