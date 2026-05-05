package com.rms.dto.request;

import com.rms.entity.enums.PaymentMethod;
import com.rms.entity.enums.TransactionType;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class TransactionRequest {
    private Long branchId; // Optional if user belongs to one branch
    private Long partnerId; // Optional
    private TransactionType transactionType;
    private PaymentMethod paymentMethod;
    private BigDecimal totalAmount;
    private BigDecimal paidAmount;
    private String notes;
    private String evidenceImageUrl;
}
