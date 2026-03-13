package com.jobmarket.controller;

import com.jobmarket.dto.*;
import com.jobmarket.model.User;
import com.jobmarket.service.PredictionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class PredictionController {

    private final PredictionService predictionService;

    @PostMapping("/predict")
    public ResponseEntity<PredictResponse> predict(
            @RequestBody PredictRequest request,
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(predictionService.predict(request, user));
    }

    @PostMapping("/extract-skills")
    public ResponseEntity<SkillExtractionResponse> extractSkills(
            @RequestBody SkillExtractionRequest request) {
        // Simple NLP-style keyword extraction
        String text = request.getText().toLowerCase();
        List<String> knownSkills = Arrays.asList(
                "python", "java", "javascript", "react", "angular", "vue", "node.js",
                "spring boot", "django", "flask", "machine learning", "deep learning",
                "nlp", "tensorflow", "pytorch", "sql", "mysql", "postgresql", "mongodb",
                "docker", "kubernetes", "aws", "azure", "gcp", "git", "ci/cd",
                "html", "css", "typescript", "rust", "go", "c++", "scala",
                "spark", "hadoop", "kafka", "redis", "elasticsearch", "graphql",
                "rest api", "microservices", "devops", "agile", "scrum",
                "data science", "data engineering", "cloud computing", "cybersecurity");

        List<String> extracted = new ArrayList<>();
        for (String skill : knownSkills) {
            if (text.contains(skill)) {
                extracted.add(skill);
            }
        }

        return ResponseEntity.ok(SkillExtractionResponse.builder()
                .extractedSkills(extracted)
                .originalText(request.getText())
                .build());
    }
}
