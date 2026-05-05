package com.rms.service;

import com.rms.dto.request.UserCreateRequest;
import com.rms.dto.request.UserUpdateRequest;
import com.rms.dto.response.UserResponse;
import java.util.List;

public interface UserService {
    List<UserResponse> getAllUsers();
    UserResponse getUserById(Long id);
    UserResponse createUser(UserCreateRequest request);
    UserResponse updateUser(Long id, UserUpdateRequest request);
    void deleteUser(Long id);
    UserResponse getMyProfile();
}
