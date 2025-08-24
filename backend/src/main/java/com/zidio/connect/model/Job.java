package com.zidio.connect.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Job {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String title;
    private String company;
    private String location;
    private String description;
    private String type; // INTERNSHIP, FULL_TIME, PART_TIME
    private String requirements;
    private Double salary;
    private Boolean isActive = true;
    
    @ManyToOne
    @JoinColumn(name = "recruiter_id")
    private User recruiter;
}