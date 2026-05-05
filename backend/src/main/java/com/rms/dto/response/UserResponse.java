package com.rms.dto.response;

import com.rms.entity.enums.Role;
import lombok.Data;

@Data
public class UserResponse {
    private Long id;
    private String username;
    private String fullName;
    private Role role;
    private java.util.List<BranchResponse> branches;
}
