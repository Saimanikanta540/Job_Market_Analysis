package com.jobmarket.dto;

import lombok.*;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PredictResponse {
    private Double predictedSalary;
    private Double confidenceScore;
    private String skills;
    private Integer experience;
    private String location;
}
