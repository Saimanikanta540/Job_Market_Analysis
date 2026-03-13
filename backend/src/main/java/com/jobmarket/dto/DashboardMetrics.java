package com.jobmarket.dto;

import lombok.*;
import java.util.*;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardMetrics {
    private Long totalJobs;
    private Double averageSalary;
    private String topSkill;
    private String topLocation;
    private List<SkillCount> topSkills;
    private List<SalaryTrend> salaryTrends;
    private List<LocationDistribution> locationDistribution;
    private List<DemandGrowth> demandGrowth;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class SkillCount {
        private String skill;
        private Long count;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class SalaryTrend {
        private String experience;
        private Double averageSalary;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class LocationDistribution {
        private String location;
        private Long count;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class DemandGrowth {
        private String month;
        private Long jobCount;
    }
}
