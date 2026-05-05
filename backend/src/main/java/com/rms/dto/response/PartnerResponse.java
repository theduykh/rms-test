package com.rms.dto.response;

import com.rms.entity.enums.PartnerType;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class PartnerResponse {
    private Long id;
    private String name;
    private PartnerType type;
    private String phone;
    private BigDecimal currentDebt;
}
