package com.rms.service.impl;

import com.rms.dto.request.UserCreateRequest;
import com.rms.dto.request.UserUpdateRequest;
import com.rms.dto.response.BranchResponse;
import com.rms.dto.response.UserResponse;
import com.rms.entity.Branch;
import com.rms.entity.User;
import com.rms.repository.BranchRepository;
import com.rms.repository.UserRepository;
import com.rms.service.UserService;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BranchRepository branchRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public List<UserResponse> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public UserResponse getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return convertToResponse(user);
    }

    @Override
    public UserResponse createUser(UserCreateRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setFullName(request.getFullName());
        user.setRole(request.getRole());

        if (request.getBranchIds() != null && !request.getBranchIds().isEmpty()) {
            java.util.Set<Branch> branches = new java.util.HashSet<>(branchRepository.findAllById(request.getBranchIds()));
            user.setBranches(branches);
        }

        User savedUser = userRepository.save(user);
        return convertToResponse(savedUser);
    }

    @Override
    public UserResponse updateUser(Long id, UserUpdateRequest request) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setFullName(request.getFullName());
        user.setRole(request.getRole());

        if (request.getBranchIds() != null) {
             java.util.Set<Branch> branches = new java.util.HashSet<>(branchRepository.findAllById(request.getBranchIds()));
             user.setBranches(branches);
        }
        
        if (request.getPassword() != null && !request.getPassword().isEmpty()) {
            user.setPassword(passwordEncoder.encode(request.getPassword()));
        }

        User updatedUser = userRepository.save(user);
        return convertToResponse(updatedUser);
    }

    @Override
    public void deleteUser(Long id) {
        if (!userRepository.existsById(id)) {
            throw new RuntimeException("User not found");
        }
        userRepository.deleteById(id);
    }

    @Override
    public UserResponse getMyProfile() {
        String username = ((org.springframework.security.core.userdetails.UserDetails)
                org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication().getPrincipal()).getUsername();
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return convertToResponse(user);
    }
    
    private UserResponse convertToResponse(User user) {
        UserResponse response = new UserResponse();
        BeanUtils.copyProperties(user, response);
        
        if (user.getBranches() != null) {
            List<BranchResponse> branchResponses = user.getBranches().stream().map(branch -> {
                BranchResponse br = new BranchResponse();
                BeanUtils.copyProperties(branch, br);
                return br;
            }).collect(Collectors.toList());
            response.setBranches(branchResponses);
        }
        
        return response;
    }
}
