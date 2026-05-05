package com.rms.repository;

import com.rms.entity.DebtLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DebtLogRepository extends JpaRepository<DebtLog, Long> {
    List<DebtLog> findByPartnerIdOrderByCreatedAtDesc(Long partnerId);
}
