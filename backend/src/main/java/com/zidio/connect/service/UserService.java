package com.zidio.connect.service;

import com.zidio.connect.model.User;
import com.zidio.connect.model.Job;
import com.zidio.connect.model.Application;
import com.zidio.connect.repository.UserRepository;
import com.zidio.connect.repository.JobRepository;
import com.zidio.connect.repository.ApplicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private JobRepository jobRepository;
    
    @Autowired
    private ApplicationRepository applicationRepository;

    public User registerUser(User user) {
        return userRepository.save(user);
    }

    public User getUserByEmail(String email) {
        return userRepository.findByEmail(email);
    }
    
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User getUserById(Long id) {
        return userRepository.findById(id).orElse(null);
    }

    public User blockUser(Long id) {
        User user = userRepository.findById(id).orElse(null);
        if (user != null) {
            user.setBlocked(true);
            return userRepository.save(user);
        }
        return null;
    }

    public User unblockUser(Long id) {
        User user = userRepository.findById(id).orElse(null);
        if (user != null) {
            user.setBlocked(false);
            return userRepository.save(user);
        }
        return null;
    }

    public User updateUser(User user) {
        return userRepository.save(user);
    }

    public boolean deleteUser(Long id) {
        System.out.println("UserService.deleteUser called with ID: " + id);
        
        try {
            Optional<User> user = userRepository.findById(id);
            if (user.isPresent()) {
                User userToDelete = user.get();
                System.out.println("Found user: " + userToDelete.getName() + " (Role: " + userToDelete.getRole() + ")");
                
                // If user is a recruiter, delete their jobs first
                if ("RECRUITER".equals(userToDelete.getRole())) {
                    List<Job> userJobs = jobRepository.findByRecruiterId(id);
                    System.out.println("Found " + userJobs.size() + " jobs for this recruiter");
                    
                    // Delete applications for these jobs first
                    for (Job job : userJobs) {
                        List<Application> jobApplications = applicationRepository.findByJobId(job.getId());
                        System.out.println("Deleting " + jobApplications.size() + " applications for job: " + job.getTitle());
                        applicationRepository.deleteAll(jobApplications);
                    }
                    
                    // Then delete the jobs
                    jobRepository.deleteAll(userJobs);
                    System.out.println("Deleted all jobs for recruiter");
                }
                
                // If user is a student, delete their applications first
                if ("STUDENT".equals(userToDelete.getRole())) {
                    List<Application> userApplications = applicationRepository.findByStudentId(id);
                    System.out.println("Found " + userApplications.size() + " applications for this student");
                    applicationRepository.deleteAll(userApplications);
                    System.out.println("Deleted all applications for student");
                }
                
                // Now delete the user
                userRepository.deleteById(id);
                System.out.println("User deleted successfully");
                return true;
            } else {
                System.out.println("User not found with ID: " + id);
                return false;
            }
        } catch (Exception e) {
            System.out.println("Exception in deleteUser: " + e.getMessage());
            e.printStackTrace();
            return false;
        }
    }
}