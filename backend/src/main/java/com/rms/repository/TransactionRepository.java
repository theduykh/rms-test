package com.rms.repository;

import com.rms.entity.Transaction;
import com.rms.entity.enums.PaymentMethod;
import com.rms.entity.enums.TransactionType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    Page<Transaction> findByBranchId(Long branchId, Pageable pageable);
    Page<Transaction> findByPartnerId(Long partnerId, Pageable pageable);
    Page<Transaction> findByBranchIdAndPartnerId(Long branchId, Long partnerId, Pageable pageable);

    @Query("SELECT SUM(t.paidAmount) FROM Transaction t " +
            "WHERE (:branchId IS NULL OR t.branch.id = :branchId) " +
            "AND t.transactionType IN :types " +
            "AND t.transactionDate BETWEEN :startDate AND :endDate")
    BigDecimal sumPaidAmountByBranchAndTypeAndDate(
            @Param("branchId") Long branchId,
            @Param("types") List<TransactionType> types,
            @Param("startDate") LocalDateTime startDate,
            @Param("endDate") LocalDateTime endDate);

    // For Admin (All branches)
    @Query("SELECT SUM(t.paidAmount) FROM Transaction t " +
            "WHERE t.transactionType IN :types " +
            "AND t.transactionDate BETWEEN :startDate AND :endDate")
    BigDecimal sumPaidAmountByTypeAndDate(
            @Param("types") List<TransactionType> types,
            @Param("startDate") LocalDateTime startDate,
            @Param("endDate") LocalDateTime endDate);

    List<Transaction> findAllByPartnerIdOrderByTransactionDateDesc(Long partnerId);

    @Query("SELECT SUM(t.paidAmount) FROM Transaction t " +
            "WHERE (:branchId IS NULL OR t.branch.id = :branchId) " +
            "AND t.paymentMethod = :method " +
            "AND t.transactionDate BETWEEN :startDate AND :endDate")
    BigDecimal sumPaidAmountByMethod(
            @Param("branchId") Long branchId,
            @Param("method") PaymentMethod method,
            @Param("startDate") LocalDateTime startDate,
            @Param("endDate") LocalDateTime endDate);

    @Query("SELECT SUM(t.paidAmount) FROM Transaction t " +
            "WHERE (:branchId IS NULL OR t.branch.id = :branchId) " +
            "AND t.transactionType = :type " +
            "AND t.paymentMethod = :method " +
            "AND t.transactionDate BETWEEN :startDate AND :endDate")
    BigDecimal sumPaidAmountByTypeAndMethod(
            @Param("branchId") Long branchId,
            @Param("type") TransactionType type,
            @Param("method") PaymentMethod method,
            @Param("startDate") LocalDateTime startDate,
            @Param("endDate") LocalDateTime endDate);

    @Query("SELECT SUM(t.totalAmount - t.paidAmount) FROM Transaction t " +
            "WHERE (:branchId IS NULL OR t.branch.id = :branchId) " +
            "AND t.paymentMethod = :method " +
            "AND t.transactionDate BETWEEN :startDate AND :endDate")
    BigDecimal sumUnpaidAmountByMethod(
            @Param("branchId") Long branchId,
            @Param("method") PaymentMethod method,
            @Param("startDate") LocalDateTime startDate,
            @Param("endDate") LocalDateTime endDate);

    @Query("SELECT SUM(t.totalAmount) FROM Transaction t " +
            "WHERE (:branchId IS NULL OR t.branch.id = :branchId) " +
            "AND t.transactionType = :type " +
            "AND t.transactionDate BETWEEN :startDate AND :endDate")
    BigDecimal sumTotalAmountByType(
            @Param("branchId") Long branchId,
            @Param("type") TransactionType type,
            @Param("startDate") LocalDateTime startDate,
            @Param("endDate") LocalDateTime endDate);
}
