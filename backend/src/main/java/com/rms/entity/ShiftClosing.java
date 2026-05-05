package com.rms.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "shift_closings")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ShiftClosing {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "branch_id")
    private Branch branch;

    @ManyToOne
    @JoinColumn(name = "staff_id")
    private User staff;

    private LocalDateTime startTime;
    private LocalDateTime endTime;

    @Column(precision = 19, scale = 4)
    private BigDecimal systemCash;

    @Column(precision = 19, scale = 4)
    private BigDecimal actualCash;

    @Column(precision = 19, scale = 4)
    private BigDecimal difference;

    @Column(columnDefinition = "TEXT")
    private String explanation;
}
