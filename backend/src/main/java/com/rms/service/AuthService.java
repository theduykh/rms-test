package com.rms.service;

import com.rms.dto.request.LoginRequest;
import com.rms.dto.request.SignupRequest;
import com.rms.dto.response.JwtResponse;

public interface AuthService {
    JwtResponse authenticateUser(LoginRequest loginRequest);
    void registerUser(SignupRequest signupRequest);
}
