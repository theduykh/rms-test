package com.rms.controller;

import com.rms.dto.request.PartnerRequest;
import com.rms.dto.response.PartnerResponse;
import com.rms.service.PartnerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/partners")
@PreAuthorize("hasRole('ADMIN_OWNER') or hasRole('ACCOUNTANT')")
public class PartnerController {

    @Autowired
    private PartnerService partnerService;

    @GetMapping
    public ResponseEntity<List<PartnerResponse>> getAllPartners() {
        return ResponseEntity.ok(partnerService.getAllPartners());
    }

    @GetMapping("/debt-summary")
    public ResponseEntity<List<PartnerResponse>> getPartnersWithDebt() {
        return ResponseEntity.ok(partnerService.getPartnersWithDebt());
    }

    @GetMapping("/{id}")
    public ResponseEntity<PartnerResponse> getPartnerById(@PathVariable Long id) {
        return ResponseEntity.ok(partnerService.getPartnerById(id));
    }

    @PostMapping
    public ResponseEntity<PartnerResponse> createPartner(@RequestBody PartnerRequest request) {
        return ResponseEntity.ok(partnerService.createPartner(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<PartnerResponse> updatePartner(@PathVariable Long id, @RequestBody PartnerRequest request) {
        return ResponseEntity.ok(partnerService.updatePartner(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN_OWNER')")
    public ResponseEntity<?> deletePartner(@PathVariable Long id) {
        partnerService.deletePartner(id);
        return ResponseEntity.ok("Partner deleted successfully");
    }
}
