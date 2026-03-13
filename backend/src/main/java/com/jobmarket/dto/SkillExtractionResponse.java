package com.jobmarket.dto;

import lombok.*;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SkillExtractionResponse {
    private List<String> extractedSkills;
    private String originalText;
}
