package com.jobmarket.repository;

import com.jobmarket.model.Job;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface JobRepository extends JpaRepository<Job, Long> {

    @Query("SELECT j.location, COUNT(j) FROM Job j GROUP BY j.location ORDER BY COUNT(j) DESC")
    List<Object[]> countByLocation();

    @Query("SELECT j.location FROM Job j GROUP BY j.location ORDER BY COUNT(j) DESC LIMIT 1")
    String findTopLocation();

    @Query("SELECT AVG(j.salary) FROM Job j WHERE j.salary IS NOT NULL")
    Double findAverageSalary();
}
