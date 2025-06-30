
package com.iorta.user;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class userController {

    @Autowired
    private userService userService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody userLoginDto loginDto) {
        Map<String, Object> result = userService.login(loginDto);
        if ("SUCCESS".equals(result.get("status"))) {
            return ResponseEntity.ok(result);
        } else {
            return ResponseEntity.status(401).body(result);
        }
    }
}
