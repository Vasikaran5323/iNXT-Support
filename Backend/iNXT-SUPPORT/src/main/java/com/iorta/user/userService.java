
package com.iorta.user;

import java.util.Map;

public interface userService {
    Map<String, Object> login(userLoginDto loginDto);
}
