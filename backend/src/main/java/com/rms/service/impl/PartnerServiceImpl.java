package com.rms.service.impl;

import com.rms.dto.request.PartnerRequest;
import com.rms.dto.response.PartnerResponse;
import com.rms.entity.Partner;
import com.rms.repository.PartnerRepository;
import com.rms.service.PartnerService;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class PartnerServiceImpl implements PartnerService {

    @Autowired
    private PartnerRepository partnerRepository;

    @Override
    public List<PartnerResponse> getAllPartners() {
        return partnerRepository.findAll().stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public PartnerResponse getPartnerById(Long id) {
        Partner partner = partnerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Partner not found"));
        return convertToResponse(partner);
    }

    @Override
    public PartnerResponse createPartner(PartnerRequest request) {
        Partner partner = new Partner();
        BeanUtils.copyProperties(request, partner);
        Partner savedPartner = partnerRepository.save(partner);
        return convertToResponse(savedPartner);
    }

    @Override
    public PartnerResponse updatePartner(Long id, PartnerRequest request) {
        Partner partner = partnerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Partner not found"));
        
        BeanUtils.copyProperties(request, partner);
        Partner updatedPartner = partnerRepository.save(partner);
        return convertToResponse(updatedPartner);
    }

    @Override
    public List<PartnerResponse> getPartnersWithDebt() {
        return partnerRepository.findByCurrentDebtNot(java.math.BigDecimal.ZERO).stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public void deletePartner(Long id) {
        if (!partnerRepository.existsById(id)) {
            throw new RuntimeException("Partner not found");
        }
        partnerRepository.deleteById(id);
    }

    private PartnerResponse convertToResponse(Partner partner) {
        PartnerResponse response = new PartnerResponse();
        BeanUtils.copyProperties(partner, response);
        return response;
    }
}
