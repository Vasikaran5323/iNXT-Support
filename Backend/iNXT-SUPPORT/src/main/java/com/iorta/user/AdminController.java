package com.iorta.user;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private userServiceImpl userService;

    @PostMapping("/Createusers")
    public ResponseEntity<?> createUser(@RequestBody userMasterDao newUser, @RequestHeader("adminCode") String adminCode) {
        Map<String, Object> resp = userService.createUser(newUser, adminCode);
        if ("SUCCESS".equals(resp.get("status"))) {
            return ResponseEntity.ok(resp);
        } else {
            return ResponseEntity.badRequest().body(resp);
        }
    }

    @GetMapping("/users")
    public List<userMasterDao> getAllUsers() {
        return userService.getAllUsers();
    }

    @PutMapping("/updateUser/{id}")
    public ResponseEntity<?> updateUser(@PathVariable Long id, @RequestBody userMasterDao updatedUser) {
        Map<String, Object> resp = userService.updateUser(id, updatedUser);
        return ResponseEntity.ok(resp);
    }

    @DeleteMapping("/deleteUser/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        Map<String, Object> resp = userService.deleteUser(id);
        return ResponseEntity.ok(resp);
    }
}
