package com.zidio.connect.controller;

import com.zidio.connect.model.User;
import com.zidio.connect.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {
    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public User registerUser(@RequestBody User user) {
        return userService.registerUser(user);
    }

    @GetMapping("/email/{email}")
    public User getUserByEmail(@PathVariable String email) {
        return userService.getUserByEmail(email);
    }
    @GetMapping
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    @GetMapping("/{id}")
    public User getUserById(@PathVariable Long id) {
        return userService.getUserById(id);
    }

    @PutMapping("/{id}/block")
    public User blockUser(@PathVariable Long id) {
        return userService.blockUser(id);
    }

    @PutMapping("/{id}/unblock")
    public User unblockUser(@PathVariable Long id) {
        return userService.unblockUser(id);
    }

    @PutMapping("/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody User user) {
        user.setId(id);
        return userService.updateUser(user);
    }

@DeleteMapping("/{id}")
public ResponseEntity<String> deleteUser(@PathVariable Long id) {
    System.out.println("Attempting to delete user with ID: " + id); // Debug log
    
    try {
        boolean deleted = userService.deleteUser(id);
        if (deleted) {
            System.out.println("User deleted successfully"); // Debug log
            return ResponseEntity.ok("User deleted successfully");
        } else {
            System.out.println("User not found with ID: " + id); // Debug log
            return ResponseEntity.badRequest().body("User not found");
        }
    } catch (Exception e) {
        System.out.println("Error deleting user: " + e.getMessage()); // Debug log
        e.printStackTrace();
        return ResponseEntity.internalServerError().body("Error deleting user");
    }
}

}