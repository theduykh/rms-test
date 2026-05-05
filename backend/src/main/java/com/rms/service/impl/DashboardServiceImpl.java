package com.rms.service.impl;

import com.rms.dto.response.DashboardResponse;
import com.rms.entity.enums.TransactionType;
import com.rms.repository.TransactionRepository;
import com.rms.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.Arrays;
import java.util.List;

@Service
public class DashboardServiceImpl implements DashboardService {

    @Autowired
    private TransactionRepository transactionRepository;

    @Override
    public DashboardResponse getStats(Long branchId) {
        LocalDateTime now = LocalDateTime.now();
        LocalDate today = LocalDate.now();
        
        // Time Ranges
        LocalDateTime startOfDay = today.atStartOfDay();
        LocalDateTime endOfDay = today.atTime(LocalTime.MAX);
        
        LocalDateTime startOfWeek = today.with(java.time.temporal.TemporalAdjusters.previousOrSame(java.time.DayOfWeek.MONDAY)).atStartOfDay();
        LocalDateTime startOfMonth = today.with(java.time.temporal.TemporalAdjusters.firstDayOfMonth()).atStartOfDay();

        return DashboardResponse.builder()
                .today(calculateStats(branchId, startOfDay, endOfDay))
                .thisWeek(calculateStats(branchId, startOfWeek, endOfDay))
                .thisMonth(calculateStats(branchId, startOfMonth, endOfDay))
                .build();
    }

    private DashboardResponse.PeriodStats calculateStats(Long branchId, LocalDateTime start, LocalDateTime end) {
        List<TransactionType> inTypes = Arrays.asList(TransactionType.SALE, TransactionType.DEBT_COLLECTION);
        List<TransactionType> outTypes = Arrays.asList(TransactionType.EXPENSE, TransactionType.DEBT_REPAYMENT);

        BigDecimal moneyIn;
        BigDecimal moneyOut;

        if (branchId != null) {
            moneyIn = transactionRepository.sumPaidAmountByBranchAndTypeAndDate(branchId, inTypes, start, end);
            moneyOut = transactionRepository.sumPaidAmountByBranchAndTypeAndDate(branchId, outTypes, start, end);
        } else {
            moneyIn = transactionRepository.sumPaidAmountByTypeAndDate(inTypes, start, end);
            moneyOut = transactionRepository.sumPaidAmountByTypeAndDate(outTypes, start, end);
        }

        moneyIn = moneyIn != null ? moneyIn : BigDecimal.ZERO;
        moneyOut = moneyOut != null ? moneyOut : BigDecimal.ZERO;

        return DashboardResponse.PeriodStats.builder()
                .moneyIn(moneyIn)
                .moneyOut(moneyOut)
                .balance(moneyIn.subtract(moneyOut))
                .build();
    }
}
