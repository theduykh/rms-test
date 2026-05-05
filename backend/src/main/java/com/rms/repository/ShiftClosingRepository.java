package com.rms.repository;

import com.rms.entity.ShiftClosing;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ShiftClosingRepository extends JpaRepository<ShiftClosing, Long> {
}
