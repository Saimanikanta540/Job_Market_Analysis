package com.jobmarket.service;

import com.jobmarket.dto.PredictRequest;
import com.jobmarket.dto.PredictResponse;
import com.jobmarket.model.Prediction;
import com.jobmarket.model.User;
import com.jobmarket.repository.PredictionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class PredictionService {

        private final PredictionRepository predictionRepository;
        private final RestTemplate restTemplate;

        @Value("${ml.service.url}")
        private String mlServiceUrl;

        public PredictResponse predict(PredictRequest request, User user) {
                PredictResponse response;

                try {
                        // Call ML service
                        HttpHeaders headers = new HttpHeaders();
                        headers.setContentType(MediaType.APPLICATION_JSON);

                        Map<String, Object> body = Map.of(
                                        "skills", request.getSkills(),
                                        "experience", request.getExperience(),
                                        "location", request.getLocation());

                        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(body, headers);

                        @SuppressWarnings("unchecked")
                        ResponseEntity<Map<String, Object>> mlResponse = restTemplate.exchange(
                                        mlServiceUrl + "/predict",
                                        HttpMethod.POST,
                                        entity,
                                        (Class<Map<String, Object>>) (Class<?>) Map.class);

                        Map<String, Object> mlBody = mlResponse.getBody();
                        Double predictedSalary = mlBody != null
                                        ? ((Number) mlBody.get("predicted_salary")).doubleValue()
                                        : 0.0;
                        Double confidence = mlBody != null && mlBody.get("confidence") != null
                                        ? ((Number) mlBody.get("confidence")).doubleValue()
                                        : 0.85;

                        response = PredictResponse.builder()
                                        .predictedSalary(predictedSalary)
                                        .confidenceScore(confidence)
                                        .skills(request.getSkills())
                                        .experience(request.getExperience())
                                        .location(request.getLocation())
                                        .build();

                } catch (Exception e) {
                        log.warn("ML service unavailable, using fallback prediction: {}", e.getMessage());
                        // Fallback: simple heuristic prediction
                        double baseSalary = 400000;
                        double experienceMultiplier = request.getExperience() * 80000;
                        String[] skills = request.getSkills().split("\\s+");
                        double skillBonus = skills.length * 50000;

                        double predicted = baseSalary + experienceMultiplier + skillBonus;

                        response = PredictResponse.builder()
                                        .predictedSalary(predicted)
                                        .confidenceScore(0.72)
                                        .skills(request.getSkills())
                                        .experience(request.getExperience())
                                        .location(request.getLocation())
                                        .build();
                }

                // Save prediction
                Prediction prediction = Prediction.builder()
                                .userId(user.getId())
                                .skillsInput(request.getSkills())
                                .predictedSalary(response.getPredictedSalary())
                                .confidenceScore(response.getConfidenceScore())
                                .build();
                predictionRepository.save(prediction);

                return response;
        }
}
