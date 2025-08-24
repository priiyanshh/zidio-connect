package com.zidio.connect.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Application {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "job_id")
    private Job job;
    
    @ManyToOne
    @JoinColumn(name = "student_id")
    private User student;
    
    private String status = "PENDING"; // PENDING, SHORTLISTED, REJECTED, ACCEPTED
    private String resumeUrl;
    private String coverLetter;
}