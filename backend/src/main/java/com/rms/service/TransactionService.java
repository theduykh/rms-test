package com.rms.service;

import com.rms.dto.request.TransactionRequest;
import com.rms.dto.response.TransactionResponse;
import com.rms.entity.enums.TransactionType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface TransactionService {
    Page<TransactionResponse> getTransactions(Long branchId, Long partnerId, Pageable pageable);
    TransactionResponse getTransactionById(Long id);
    TransactionResponse createTransaction(TransactionRequest request);
    void deleteTransaction(Long id); // Admin only, reverse debt logic
}
