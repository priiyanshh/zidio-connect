package com.zidio.connect.service;

import com.zidio.connect.model.Job;
import com.zidio.connect.repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class JobService {
    @Autowired
    private JobRepository jobRepository;
    
    public Job createJob(Job job) {
        return jobRepository.save(job);
    }
    
    public List<Job> getAllActiveJobs() {
        return jobRepository.findByIsActiveTrue();
    }
    
    public Job getJobById(Long id) {
        return jobRepository.findById(id).orElse(null);
    }
    
    public List<Job> getJobsByRecruiter(Long recruiterId) {
        return jobRepository.findByRecruiterId(recruiterId);
    }
}