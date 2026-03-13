package com.jobmarket.repository;

import com.jobmarket.model.Prediction;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PredictionRepository extends JpaRepository<Prediction, Long> {
    List<Prediction> findByUserIdOrderByTimestampDesc(Long userId);
}
