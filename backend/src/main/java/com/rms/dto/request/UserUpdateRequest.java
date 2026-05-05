package com.rms.dto.request;

import com.rms.entity.enums.Role;
import lombok.Data;

@Data
public class UserUpdateRequest {
    private String fullName;
    private Role role;
    private java.util.List<Long> branchIds;
    private String password; // Optional: for password reset
}
