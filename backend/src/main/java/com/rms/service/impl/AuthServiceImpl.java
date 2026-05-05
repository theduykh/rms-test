package com.rms.service.impl;

import com.rms.config.JwtUtils;
import com.rms.dto.request.LoginRequest;
import com.rms.dto.request.SignupRequest;
import com.rms.dto.response.JwtResponse;
import com.rms.entity.Branch;
import com.rms.entity.User;
import com.rms.entity.enums.Role;
import com.rms.repository.BranchRepository;
import com.rms.repository.UserRepository;
import com.rms.security.UserDetailsImpl;
import com.rms.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AuthServiceImpl implements AuthService {
    @Autowired
    AuthenticationManager authenticationManager;

    @Autowired
    UserRepository userRepository;

    @Autowired
    BranchRepository branchRepository;

    @Autowired
    PasswordEncoder encoder;

    @Autowired
    JwtUtils jwtUtils;

    @Override
    public JwtResponse authenticateUser(LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getUsername(), loginRequest.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication);

        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        List<String> roles = userDetails.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.toList());
        
        // Fetch User to get BranchIds
        User user = userRepository.findById(userDetails.getId()).orElseThrow();

        List<com.rms.dto.response.BranchResponse> branches = user.getBranches().stream().map(b -> {
            com.rms.dto.response.BranchResponse br = new com.rms.dto.response.BranchResponse();
            br.setId(b.getId());
            br.setName(b.getName());
            br.setAddress(b.getAddress());
            return br;
        }).collect(Collectors.toList());

        return new JwtResponse(jwt,
                userDetails.getId(),
                userDetails.getUsername(),
                user.getFullName(),
                roles,
                branches);
    }

    @Override
    public void registerUser(SignupRequest signUpRequest) {
        if (userRepository.findByUsername(signUpRequest.getUsername()).isPresent()) {
            throw new RuntimeException("Error: Username is already taken!");
        }

        // Create new user's account
        User user = new User();
        user.setUsername(signUpRequest.getUsername());
        user.setPassword(encoder.encode(signUpRequest.getPassword()));
        user.setFullName(signUpRequest.getFullName());
        user.setRole(signUpRequest.getRole());

        if (signUpRequest.getBranchId() != null) {
            Branch branch = branchRepository.findById(signUpRequest.getBranchId())
                    .orElseThrow(() -> new RuntimeException("Error: Branch not found."));
             user.getBranches().add(branch);
        }

        userRepository.save(user);
    }
}
