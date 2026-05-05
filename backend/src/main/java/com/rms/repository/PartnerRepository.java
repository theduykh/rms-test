package com.rms.repository;

import com.rms.entity.Partner;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PartnerRepository extends JpaRepository<Partner, Long> {
    java.util.List<Partner> findByCurrentDebtNot(java.math.BigDecimal amount);
}
