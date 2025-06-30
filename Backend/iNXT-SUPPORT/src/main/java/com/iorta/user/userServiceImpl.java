
package com.iorta.user;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;

import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
public class userServiceImpl implements userService {

    @Autowired
    private userMasterRepository userRepo;

    private final String SECRET_KEY = "Token@#54!@"; 

    @Override
    public Map<String, Object> login(userLoginDto loginDto) {
        Map<String, Object> resp = new HashMap<>();
        Optional<userMasterDao> userOpt = userRepo.findByUmCode(loginDto.getEmployeeCode());

        if (userOpt.isPresent()) {
        	userMasterDao user = userOpt.get();
            if (user.getPassword().equals(loginDto.getPassword()) && "N".equals(user.getFrozenFlag())) {
                resp.put("employeeId", user.getUmCode());
                resp.put("roleId", user.getRoleId());
                resp.put("status", "SUCCESS");
                resp.put("message", "Login successful. Welcome to iNXT Support!");
                return resp;
            }
        }

        resp.put("status", "ERROR");
        resp.put("message", "Invalid credentials");
        return resp;
    }


    private String generateToken(String employeeCode, String role) {
        long now = System.currentTimeMillis();
        return Jwts.builder()
                .setSubject(employeeCode)
                .claim("role", role)
                .setIssuedAt(new Date(now))
                .setExpiration(new Date(now + 3600000)) // 1 hour expiry
                .signWith(SignatureAlgorithm.HS256, SECRET_KEY.getBytes())
                .compact();
    }
}
