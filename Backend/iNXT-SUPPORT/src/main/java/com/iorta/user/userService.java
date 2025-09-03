
package com.iorta.user;

import java.util.List;
import java.util.Map;

public interface userService {
   public  Map<String, Object> login(userLoginDto loginDto);
     
   public Map<String, Object> createUser(userMasterDao newUser, String adminCode);

   public  List<userMasterDao> getAllUsers();

   public Map<String, Object> updateUser(Long id, userMasterDao updatedUser);

   public Map<String, Object> deleteUser(Long id);
    

}
