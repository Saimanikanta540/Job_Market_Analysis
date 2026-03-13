package com.jobmarket.dto;

import lombok.*;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SkillExtractionRequest {
    private String text;
}
