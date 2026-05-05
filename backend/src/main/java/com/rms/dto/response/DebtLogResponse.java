package com.rms.dto.response;

import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class DebtLogResponse {
    private Long id;
    private Long partnerId;
    private Long transactionId;
    private BigDecimal amountChange;
    private BigDecimal balanceAfter;
    private LocalDateTime createdAt;
}
