package com.rms.dto.request;

import com.rms.entity.enums.Role;
import lombok.Data;

@Data
public class UserCreateRequest {
    private String username;
    private String password;
    private String fullName;
    private Role role;
    private java.util.List<Long> branchIds;
}
