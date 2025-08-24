package com.zidio.connect.repository;

import com.zidio.connect.model.Job;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface JobRepository extends JpaRepository<Job, Long> {
    List<Job> findByIsActiveTrue();
    List<Job> findByRecruiterId(Long recruiterId);
    List<Job> findByType(String type);
}