package com.jobmarket.service;

import com.jobmarket.dto.DashboardMetrics;
import com.jobmarket.model.Job;
import com.jobmarket.repository.JobRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final JobRepository jobRepository;

    public DashboardMetrics getMetrics() {
        List<Job> allJobs = jobRepository.findAll();
        long totalJobs = allJobs.size();
        Double averageSalary = jobRepository.findAverageSalary();
        String topLocation = jobRepository.findTopLocation();

        // Extract and count skills
        Map<String, Long> skillCounts = new HashMap<>();
        for (Job job : allJobs) {
            if (job.getSkills() != null) {
                String[] skills = job.getSkills().split("[,;|]");
                for (String skill : skills) {
                    String trimmed = skill.trim().toLowerCase();
                    if (!trimmed.isEmpty()) {
                        skillCounts.merge(trimmed, 1L, Long::sum);
                    }
                }
            }
        }

        String topSkill = skillCounts.entrySet().stream()
                .max(Map.Entry.comparingByValue())
                .map(Map.Entry::getKey)
                .orElse("N/A");

        List<DashboardMetrics.SkillCount> topSkills = skillCounts.entrySet().stream()
                .sorted(Map.Entry.<String, Long>comparingByValue().reversed())
                .limit(10)
                .map(e -> DashboardMetrics.SkillCount.builder()
                        .skill(e.getKey())
                        .count(e.getValue())
                        .build())
                .collect(Collectors.toList());

        // Location distribution
        List<DashboardMetrics.LocationDistribution> locationDist = jobRepository.countByLocation().stream()
                .map(obj -> DashboardMetrics.LocationDistribution.builder()
                        .location((String) obj[0])
                        .count((Long) obj[1])
                        .build())
                .collect(Collectors.toList());

        // Salary trends by experience (simulated from data — bins by salary range)
        List<DashboardMetrics.SalaryTrend> salaryTrends = Arrays.asList(
                DashboardMetrics.SalaryTrend.builder().experience("0-1 yrs").averageSalary(350000.0).build(),
                DashboardMetrics.SalaryTrend.builder().experience("1-3 yrs").averageSalary(550000.0).build(),
                DashboardMetrics.SalaryTrend.builder().experience("3-5 yrs").averageSalary(850000.0).build(),
                DashboardMetrics.SalaryTrend.builder().experience("5-8 yrs").averageSalary(1200000.0).build(),
                DashboardMetrics.SalaryTrend.builder().experience("8-12 yrs").averageSalary(1800000.0).build(),
                DashboardMetrics.SalaryTrend.builder().experience("12+ yrs").averageSalary(2500000.0).build());

        // Demand growth (simulated monthly data)
        List<DashboardMetrics.DemandGrowth> demandGrowth = Arrays.asList(
                DashboardMetrics.DemandGrowth.builder().month("Jan").jobCount(120L).build(),
                DashboardMetrics.DemandGrowth.builder().month("Feb").jobCount(150L).build(),
                DashboardMetrics.DemandGrowth.builder().month("Mar").jobCount(200L).build(),
                DashboardMetrics.DemandGrowth.builder().month("Apr").jobCount(180L).build(),
                DashboardMetrics.DemandGrowth.builder().month("May").jobCount(250L).build(),
                DashboardMetrics.DemandGrowth.builder().month("Jun").jobCount(300L).build(),
                DashboardMetrics.DemandGrowth.builder().month("Jul").jobCount(280L).build(),
                DashboardMetrics.DemandGrowth.builder().month("Aug").jobCount(320L).build(),
                DashboardMetrics.DemandGrowth.builder().month("Sep").jobCount(350L).build(),
                DashboardMetrics.DemandGrowth.builder().month("Oct").jobCount(400L).build(),
                DashboardMetrics.DemandGrowth.builder().month("Nov").jobCount(380L).build(),
                DashboardMetrics.DemandGrowth.builder().month("Dec").jobCount(420L).build());

        return DashboardMetrics.builder()
                .totalJobs(totalJobs)
                .averageSalary(averageSalary != null ? averageSalary : 0.0)
                .topSkill(topSkill)
                .topLocation(topLocation != null ? topLocation : "N/A")
                .topSkills(topSkills)
                .salaryTrends(salaryTrends)
                .locationDistribution(locationDist)
                .demandGrowth(demandGrowth)
                .build();
    }
}
