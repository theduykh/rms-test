package com.rms.dto.request;

import com.rms.entity.enums.PartnerType;
import lombok.Data;

@Data
public class PartnerRequest {
    private String name;
    private PartnerType type;
    private String phone;
}
