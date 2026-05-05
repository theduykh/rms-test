package com.rms.dto.response;

import lombok.Builder;
import lombok.Data;
import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
public class DashboardResponse {
    private PeriodStats today;
    private PeriodStats thisWeek;
    private PeriodStats thisMonth;
    // Future: List<ChartData> chartData;

    @Data
    @Builder
    public static class PeriodStats {
        private BigDecimal moneyIn;
        private BigDecimal moneyOut;
        private BigDecimal balance;
    }
}
