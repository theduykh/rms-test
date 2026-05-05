package com.rms.service;

import com.rms.dto.request.PartnerRequest;
import com.rms.dto.response.PartnerResponse;
import java.util.List;

public interface PartnerService {
    List<PartnerResponse> getAllPartners();
    PartnerResponse getPartnerById(Long id);
    PartnerResponse createPartner(PartnerRequest request);
    PartnerResponse updatePartner(Long id, PartnerRequest request);
    List<PartnerResponse> getPartnersWithDebt();
    void deletePartner(Long id);
}
