package com.rms.controller;

import com.rms.dto.response.DashboardResponse;
import com.rms.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired
    private DashboardService dashboardService;

    @GetMapping("/stats")
    public ResponseEntity<DashboardResponse> getStats(@RequestParam(required = false) Long branchId) {
        return ResponseEntity.ok(dashboardService.getStats(branchId));
    }
}
