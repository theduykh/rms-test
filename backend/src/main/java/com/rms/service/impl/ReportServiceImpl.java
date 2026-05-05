package com.rms.service.impl;

import com.rms.dto.response.ReportResponse;
import com.rms.entity.enums.PaymentMethod;
import com.rms.entity.enums.TransactionType;
import com.rms.repository.TransactionRepository;
import com.rms.repository.ShiftClosingRepository;
import com.rms.repository.PartnerRepository;
import com.rms.service.ReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ReportServiceImpl implements ReportService {

    @Autowired
    private TransactionRepository transactionRepository;

    @Autowired
    private ShiftClosingRepository shiftClosingRepository;

    @Autowired
    private PartnerRepository partnerRepository;

    @Override
    public ReportResponse.BalanceReport getBalanceReport(Long branchId, LocalDateTime start, LocalDateTime end) {
        BigDecimal cash = transactionRepository.sumPaidAmountByMethod(branchId, PaymentMethod.CASH, start, end);
        BigDecimal bank = transactionRepository.sumPaidAmountByMethod(branchId, PaymentMethod.BANK, start, end);
        BigDecimal debt = transactionRepository.sumUnpaidAmountByMethod(branchId, PaymentMethod.DEBT, start, end);

        cash = cash != null ? cash : BigDecimal.ZERO;
        bank = bank != null ? bank : BigDecimal.ZERO;
        debt = debt != null ? debt : BigDecimal.ZERO;

        return ReportResponse.BalanceReport.builder()
                .cashAmount(cash)
                .bankAmount(bank)
                .debtAmount(debt)
                .total(cash.add(bank).add(debt))
                .build();
    }

    @Override
    public ReportResponse.BankTransferReport getBankTransferReport(Long branchId, LocalDateTime start, LocalDateTime end) {
        BigDecimal in = transactionRepository.sumPaidAmountByTypeAndMethod(branchId, TransactionType.SALE, PaymentMethod.BANK, start, end);
        BigDecimal debtIn = transactionRepository.sumPaidAmountByTypeAndMethod(branchId, TransactionType.DEBT_COLLECTION, PaymentMethod.BANK, start, end);
        BigDecimal out = transactionRepository.sumPaidAmountByTypeAndMethod(branchId, TransactionType.EXPENSE, PaymentMethod.BANK, start, end);
        BigDecimal debtOut = transactionRepository.sumPaidAmountByTypeAndMethod(branchId, TransactionType.DEBT_REPAYMENT, PaymentMethod.BANK, start, end);

        BigDecimal totalIn = (in != null ? in : BigDecimal.ZERO).add(debtIn != null ? debtIn : BigDecimal.ZERO);
        BigDecimal totalOut = (out != null ? out : BigDecimal.ZERO).add(debtOut != null ? debtOut : BigDecimal.ZERO);

        return ReportResponse.BankTransferReport.builder()
                .totalIn(totalIn)
                .totalOut(totalOut)
                .net(totalIn.subtract(totalOut))
                .build();
    }

    @Override
    public ReportResponse.DebtReport getDebtReport(Long branchId, LocalDateTime start, LocalDateTime end) {
        // Debt In: New Receivable (Unpaid Sales)
        BigDecimal newDebt = transactionRepository.sumUnpaidAmountByMethod(branchId, PaymentMethod.DEBT, start, end);
        
        // Debt Out: Collected Receivable (Debt Collection)
        BigDecimal debtCollected = transactionRepository.sumPaidAmountByBranchAndTypeAndDate(branchId, List.of(TransactionType.DEBT_COLLECTION), start, end);

        newDebt = newDebt != null ? newDebt : BigDecimal.ZERO;
        debtCollected = debtCollected != null ? debtCollected : BigDecimal.ZERO;

        return ReportResponse.DebtReport.builder()
                .debtIn(newDebt)
                .debtOut(debtCollected)
                .net(newDebt.subtract(debtCollected))
                .build();
    }

    @Override
    public ReportResponse.PnlReport getPnlReport(Long branchId, LocalDateTime start, LocalDateTime end) {
        BigDecimal revenue = transactionRepository.sumTotalAmountByType(branchId, TransactionType.SALE, start, end);
        BigDecimal expense = transactionRepository.sumTotalAmountByType(branchId, TransactionType.EXPENSE, start, end);

        revenue = revenue != null ? revenue : BigDecimal.ZERO;
        expense = expense != null ? expense : BigDecimal.ZERO;

        return ReportResponse.PnlReport.builder()
                .revenue(revenue)
                .cogs(BigDecimal.ZERO) 
                .opex(expense)
                .netProfit(revenue.subtract(expense))
                .build();
    }

    @Override
    public ReportResponse.DebtAgingReport getDebtAgingReport(Long branchId) {
        List<ReportResponse.DebtAgingItem> items = partnerRepository.findAll().stream()
                .filter(p -> p.getCurrentDebt().compareTo(BigDecimal.ZERO) != 0)
                .map(p -> ReportResponse.DebtAgingItem.builder()
                        .partnerId(p.getId())
                        .partnerName(p.getName())
                        .totalDebt(p.getCurrentDebt())
                        .range0to30(p.getCurrentDebt()) 
                        .range31to60(BigDecimal.ZERO)
                        .range60plus(BigDecimal.ZERO)
                        .build())
                .collect(Collectors.toList());

        return ReportResponse.DebtAgingReport.builder()
                .items(items)
                .build();
    }

    @Override
    public ReportResponse.ShiftDiscrepancyReport getShiftDiscrepancyReport(Long branchId, LocalDateTime start, LocalDateTime end) {
        return ReportResponse.ShiftDiscrepancyReport.builder()
                .totalDifference(BigDecimal.ZERO)
                .items(new ArrayList<>())
                .build();
    }
}
