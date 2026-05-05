package com.rms.service.impl;

import com.rms.dto.request.TransactionRequest;
import com.rms.dto.response.BranchResponse;
import com.rms.dto.response.PartnerResponse;
import com.rms.dto.response.TransactionResponse;
import com.rms.dto.response.UserResponse;
import com.rms.entity.*;
import com.rms.entity.enums.PaymentMethod;
import com.rms.entity.enums.TransactionType;
import com.rms.repository.*;
import com.rms.service.TransactionService;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Service
public class TransactionServiceImpl implements TransactionService {

    @Autowired
    private TransactionRepository transactionRepository;

    @Autowired
    private PartnerRepository partnerRepository;

    @Autowired
    private BranchRepository branchRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private DebtLogRepository debtLogRepository;

    @Override
    public Page<TransactionResponse> getTransactions(Long branchId, Long partnerId, Pageable pageable) {
        if (branchId == null && partnerId == null) {
            return transactionRepository.findAll(pageable).map(this::convertToResponse);
        }
        if (branchId != null && partnerId == null) {
            return transactionRepository.findByBranchId(branchId, pageable).map(this::convertToResponse);
        }
        if (branchId == null && partnerId != null) {
            return transactionRepository.findByPartnerId(partnerId, pageable).map(this::convertToResponse);
        }
        // Both not null
        return transactionRepository.findByBranchIdAndPartnerId(branchId, partnerId, pageable).map(this::convertToResponse);
    }

    @Override
    public TransactionResponse getTransactionById(Long id) {
        Transaction transaction = transactionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Transaction not found"));
        return convertToResponse(transaction);
    }

    @Override
    @Transactional
    public TransactionResponse createTransaction(TransactionRequest request) {
        Transaction transaction = new Transaction();
        BeanUtils.copyProperties(request, transaction);

        // Set User
        String username = ((UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal()).getUsername();
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        transaction.setUser(user);

        // Set Branch (Prioritize request branch, else fail)
        if (request.getBranchId() != null) {
            Branch branch = branchRepository.findById(request.getBranchId())
                    .orElseThrow(() -> new RuntimeException("Branch not found"));
            transaction.setBranch(branch);
        } else {
             // In multi-branch system, branchId Must be explicit in transaction request
             throw new RuntimeException("Branch is required");
        }

        // Set Partner
        if (request.getPartnerId() != null) {
            Partner partner = partnerRepository.findById(request.getPartnerId())
                    .orElseThrow(() -> new RuntimeException("Partner not found"));
            transaction.setPartner(partner);
        }

        // Save initial transaction
        Transaction savedTransaction = transactionRepository.save(transaction);

        // ---------------------------------------------------------
        // CORE LOGIC: Handle Debt if payment is partial or DEBT
        // ---------------------------------------------------------
        if (transaction.getPartner() != null) {
             handleDebtLogic(savedTransaction);
        }

        return convertToResponse(savedTransaction);
    }

    private void handleDebtLogic(Transaction transaction) {
        BigDecimal total = transaction.getTotalAmount();
        BigDecimal paid = transaction.getPaidAmount();
        BigDecimal debtDelta = BigDecimal.ZERO;

        TransactionType type = transaction.getTransactionType();
        
        // Calculate Debt Change based on Transaction Type
        if (type == TransactionType.SALE) {
            // Sell goods: Debt = Total - Paid
            // If Paid < Total -> Customer owes us (Debt Increase +)
            debtDelta = total.subtract(paid);
        } else if (type == TransactionType.EXPENSE) {
            // Buy goods: Debt = Total - Paid
            // If Paid < Total -> We owe supplier (Debt Decrease -)
            // Wait, standard convention: + is RECEIVABLE (They owe us), - is PAYABLE (We owe them)
            // If we buy 100, pay 0. We owe 100. So Debt should be -100.
             debtDelta = paid.subtract(total);
        } else if (type == TransactionType.DEBT_COLLECTION) {
             // Collect debt: Customer pays us.
             // Paid amount reduces their debt. Debt Change = -Paid
             debtDelta = paid.negate();
        } else if (type == TransactionType.DEBT_REPAYMENT) {
             // Repay debt: We pay supplier.
             // Paid amount reduces our debt (makes it less negative -> more positive). Debt Change = +Paid
             debtDelta = paid;
        }

        if (debtDelta.compareTo(BigDecimal.ZERO) != 0) {
            Partner partner = transaction.getPartner();
            BigDecimal oldDebt = partner.getCurrentDebt();
            BigDecimal newDebt = oldDebt.add(debtDelta);
            
            partner.setCurrentDebt(newDebt);
            partnerRepository.save(partner);

            // Log Debt Change
            DebtLog log = new DebtLog();
            log.setPartner(partner);
            log.setTransaction(transaction);
            log.setAmountChange(debtDelta);
            log.setBalanceAfter(newDebt);
            log.setCreatedAt(LocalDateTime.now());
            debtLogRepository.save(log);
        }
    }

    @Override
    @Transactional
    public void deleteTransaction(Long id) {
        // Warning: This implies reversing debt logic which is complex.
        // For simple MVP, just delete. Real system needs "Void" transaction.
        Transaction transaction = transactionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Transaction not found"));
        transactionRepository.delete(transaction);
    }

    private TransactionResponse convertToResponse(Transaction transaction) {
        TransactionResponse response = new TransactionResponse();
        BeanUtils.copyProperties(transaction, response);
        
        if (transaction.getBranch() != null) {
             BranchResponse b = new BranchResponse();
             BeanUtils.copyProperties(transaction.getBranch(), b);
             response.setBranch(b);
        }
        
        if (transaction.getUser() != null) {
            UserResponse u = new UserResponse();
            BeanUtils.copyProperties(transaction.getUser(), u);
            response.setUser(u);
        }

        if (transaction.getPartner() != null) {
            PartnerResponse p = new PartnerResponse();
            BeanUtils.copyProperties(transaction.getPartner(), p);
            response.setPartner(p);
        }
        
        return response;
    }
}
