package com.iorta.user;

import com.iorta.utils.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.util.*;

@Service
public class userServiceImpl implements userService {

    @Autowired
    private userMasterRepository userRepo;

    @Autowired
    private userRoleRepository roleRepo;

    @Autowired
    private JwtUtil jwtUtil;

    @Override
    public Map<String, Object> login(userLoginDto loginDto) {
        Map<String, Object> resp = new HashMap<>();
        Optional<userMasterDao> userOpt = userRepo.findByUmCode(loginDto.getEmployeeCode());

        if (userOpt.isPresent()) {
            userMasterDao user = userOpt.get();
            if (user.getPassword().equals(loginDto.getPassword()) && "N".equals(user.getFrozenFlag())) {
                String roleName = roleRepo.findById(user.getRoleId()).map(userRoleDao::getRoleName).orElse("User");
                String token = jwtUtil.generateToken(user.getUmCode(), roleName);

                resp.put("employeeCode", user.getUmCode());
                resp.put("employeeName", user.getUm_name());
                resp.put("roleId", user.getRoleId());
                resp.put("token", token);
                resp.put("status", "SUCCESS");
                resp.put("message", "Login successful!");
                return resp;
            }
        }

        resp.put("status", "ERROR");
        resp.put("message", "Invalid credentials");
        return resp;
    }

    @Override
    public Map<String, Object> createUser(userMasterDao newUser, String adminCode) {
        Map<String, Object> resp = new HashMap<>();

        // Validate all required fields including name
        if (newUser.getUmCode() == null || newUser.getUm_name() == null || newUser.getEmail() == null || newUser.getRoleId() == null || newUser.getMobileNo() == null) {
            resp.put("status", "ERROR");
            resp.put("message", "Employee code, name, email, mobile number, and role are mandatory.");
            return resp;
        }

        // Check if role is valid
        Optional<userRoleDao> roleOpt = roleRepo.findById(newUser.getRoleId());
        if (roleOpt.isEmpty()) {
            resp.put("status", "ERROR");
            resp.put("message", "Invalid role ID.");
            return resp;
        }

        // Generate password
        String generatedPwd = generateRandomPassword(8);
        newUser.setPassword(generatedPwd);
        newUser.setFrozenFlag("N");
        newUser.setCreatedBy(adminCode);
        newUser.setCreatedDate(new Date().toString());

        // Save
        userRepo.save(newUser);

        // Prepare response
        resp.put("status", "SUCCESS");
        resp.put("message", "User created successfully.");
        resp.put("employeeCode", newUser.getUmCode());
        resp.put("name", newUser.getUm_name());
        resp.put("email", newUser.getEmail());
        resp.put("roleId", newUser.getRoleId());
        resp.put("roleName", roleOpt.get().getRoleName());
        resp.put("mobileNo", newUser.getMobileNo());
        resp.put("password", generatedPwd);

        return resp;
    }


    private String generateRandomPassword(int length) {
        String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        SecureRandom rnd = new SecureRandom();
        StringBuilder sb = new StringBuilder(length);
        for (int i = 0; i < length; i++)
            sb.append(chars.charAt(rnd.nextInt(chars.length())));
        return sb.toString();
    }

    @Override
    public List<userMasterDao> getAllUsers() {
        return userRepo.findAll();
    }

    @Override
    public Map<String, Object> updateUser(Long id, userMasterDao updatedUser) {
        Map<String, Object> resp = new HashMap<>();
        Optional<userMasterDao> existingUserOpt = userRepo.findById(id);

        if (existingUserOpt.isPresent()) {
            userMasterDao user = existingUserOpt.get();

            // Validate role
            Optional<userRoleDao> roleOpt = roleRepo.findById(updatedUser.getRoleId());
            if (roleOpt.isEmpty()) {
                resp.put("status", "ERROR");
                resp.put("message", "Invalid role ID provided.");
                return resp;
            }

            user.setEmail(updatedUser.getEmail());
            user.setMobileNo(updatedUser.getMobileNo());
            user.setRoleId(updatedUser.getRoleId());
            user.setModifiedDate(new Date().toString());
            user.setModifiedBy("ADMIN");

            userRepo.save(user);

            resp.put("status", "SUCCESS");
            resp.put("message", "User updated successfully.");
        } else {
            resp.put("status", "ERROR");
            resp.put("message", "User not found.");
        }
        return resp;
    }

    @Override
    public Map<String, Object> deleteUser(Long id) {
        Map<String, Object> resp = new HashMap<>();
        if (userRepo.existsById(id)) {
            userRepo.deleteById(id);
            resp.put("status", "SUCCESS");
            resp.put("message", "User deleted successfully.");
        } else {
            resp.put("status", "ERROR");
            resp.put("message", "User not found.");
        }
        return resp;
    }
}
