package com.zidio.connect.repository;

import com.zidio.connect.model.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

public interface ApplicationRepository extends JpaRepository<Application, Long> {
    List<Application> findByStudentId(Long studentId);
    List<Application> findByJobId(Long jobId);
    
    // Add this method for deleting applications by job ID
    @Modifying
    @Transactional
    @Query(value = "DELETE FROM application WHERE job_id = ?1", nativeQuery = true)
    void deleteApplicationsByJobId(Long jobId);
}