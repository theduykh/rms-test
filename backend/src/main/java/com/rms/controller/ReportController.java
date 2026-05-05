package com.rms.controller;

import com.rms.dto.response.ReportResponse;
import com.rms.service.ReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "*")
public class ReportController {

    @Autowired
    private ReportService reportService;

    @GetMapping("/balance")
    public ResponseEntity<ReportResponse.BalanceReport> getBalance(
            @RequestParam(required = false) Long branchId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate) {
        return ResponseEntity.ok(reportService.getBalanceReport(branchId, startDate, endDate));
    }

    @GetMapping("/bank-transfer")
    public ResponseEntity<ReportResponse.BankTransferReport> getBankTransfer(
            @RequestParam(required = false) Long branchId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate) {
        return ResponseEntity.ok(reportService.getBankTransferReport(branchId, startDate, endDate));
    }

    @GetMapping("/debt")
    public ResponseEntity<ReportResponse.DebtReport> getDebt(
            @RequestParam(required = false) Long branchId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate) {
        return ResponseEntity.ok(reportService.getDebtReport(branchId, startDate, endDate));
    }

    @GetMapping("/pnl")
    public ResponseEntity<ReportResponse.PnlReport> getPnl(
            @RequestParam(required = false) Long branchId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate) {
        return ResponseEntity.ok(reportService.getPnlReport(branchId, startDate, endDate));
    }

    @GetMapping("/debt-aging")
    public ResponseEntity<ReportResponse.DebtAgingReport> getDebtAging(
            @RequestParam(required = false) Long branchId) {
        return ResponseEntity.ok(reportService.getDebtAgingReport(branchId));
    }

    @GetMapping("/shift-discrepancy")
    public ResponseEntity<ReportResponse.ShiftDiscrepancyReport> getShiftDiscrepancy(
            @RequestParam(required = false) Long branchId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate) {
        return ResponseEntity.ok(reportService.getShiftDiscrepancyReport(branchId, startDate, endDate));
    }
}
