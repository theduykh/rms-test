package com.rms.service;

import com.rms.dto.response.ReportResponse;
import java.time.LocalDateTime;

public interface ReportService {
    ReportResponse.BalanceReport getBalanceReport(Long branchId, LocalDateTime start, LocalDateTime end);
    ReportResponse.BankTransferReport getBankTransferReport(Long branchId, LocalDateTime start, LocalDateTime end);
    ReportResponse.DebtReport getDebtReport(Long branchId, LocalDateTime start, LocalDateTime end);
    ReportResponse.PnlReport getPnlReport(Long branchId, LocalDateTime start, LocalDateTime end);
    ReportResponse.DebtAgingReport getDebtAgingReport(Long branchId);
    ReportResponse.ShiftDiscrepancyReport getShiftDiscrepancyReport(Long branchId, LocalDateTime start, LocalDateTime end);
}
