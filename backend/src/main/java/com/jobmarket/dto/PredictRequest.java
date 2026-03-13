package com.jobmarket.dto;

import lombok.*;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PredictRequest {
    private String skills;
    private Integer experience;
    private String location;
}
