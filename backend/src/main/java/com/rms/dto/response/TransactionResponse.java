package com.rms.dto.response;

import com.rms.entity.enums.PaymentMethod;
import com.rms.entity.enums.TransactionType;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class TransactionResponse {
    private Long id;
    private BranchResponse branch;
    private UserResponse user;
    private PartnerResponse partner;
    private TransactionType transactionType;
    private PaymentMethod paymentMethod;
    private BigDecimal totalAmount;
    private BigDecimal paidAmount;
    private LocalDateTime transactionDate;
    private String notes;
    private String evidenceImageUrl;
    private Boolean isVerified;
}
