package com.rms.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

public class ReportResponse {

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class BalanceReport {
        private BigDecimal cashAmount;
        private BigDecimal bankAmount;
        private BigDecimal debtAmount;
        private BigDecimal total;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class BankTransferReport {
        private BigDecimal totalIn;
        private BigDecimal totalOut;
        private BigDecimal net;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class DebtReport {
        private BigDecimal debtIn;  // Increased receivable or decreased payable
        private BigDecimal debtOut; // Decreased receivable or increased payable
        private BigDecimal net;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class PnlReport {
        private BigDecimal revenue;
        private BigDecimal cogs;
        private BigDecimal opex;
        private BigDecimal netProfit;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class DebtAgingReport {
        private List<DebtAgingItem> items;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class DebtAgingItem {
        private Long partnerId;
        private String partnerName;
        private BigDecimal totalDebt;
        private BigDecimal range0to30;
        private BigDecimal range31to60;
        private BigDecimal range60plus;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ShiftDiscrepancyReport {
        private BigDecimal totalDifference;
        private List<ShiftDiscrepancyItem> items;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ShiftDiscrepancyItem {
        private Long shiftId;
        private String staffName;
        private java.time.LocalDateTime endTime;
        private BigDecimal difference;
    }
}
