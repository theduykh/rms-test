package com.rms.service.impl;

import com.rms.dto.request.BranchRequest;
import com.rms.dto.response.BranchResponse;
import com.rms.entity.Branch;
import com.rms.repository.BranchRepository;
import com.rms.service.BranchService;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class BranchServiceImpl implements BranchService {

    @Autowired
    private BranchRepository branchRepository;

    @Autowired
    private com.rms.repository.UserRepository userRepository;

    @Override
    public List<BranchResponse> getAllBranches() {
        return branchRepository.findAll().stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<BranchResponse> getMyBranches() {
        String username = ((org.springframework.security.core.userdetails.UserDetails) 
                org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication().getPrincipal()).getUsername();
        
        // Circular dependency risk if we inject UserService.
        // Better to use UserRepository directly or specific query.
        // Assuming we have UserRepository injected? No, we don't.
        // Let's add UserRepository.
        return userRepository.findByUsername(username)
                .map(user -> user.getBranches().stream()
                        .map(this::convertToResponse)
                        .collect(Collectors.toList()))
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @Override
    public BranchResponse getBranchById(Long id) {
        Branch branch = branchRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Branch not found"));
        return convertToResponse(branch);
    }

    @Override
    public BranchResponse createBranch(BranchRequest request) {
        Branch branch = new Branch();
        BeanUtils.copyProperties(request, branch);
        Branch savedBranch = branchRepository.save(branch);
        return convertToResponse(savedBranch);
    }

    @Override
    public BranchResponse updateBranch(Long id, BranchRequest request) {
        Branch branch = branchRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Branch not found"));
        
        branch.setName(request.getName());
        branch.setAddress(request.getAddress());
        
        Branch updatedBranch = branchRepository.save(branch);
        return convertToResponse(updatedBranch);
    }

    @Override
    public void deleteBranch(Long id) {
        if (!branchRepository.existsById(id)) {
            throw new RuntimeException("Branch not found");
        }
        branchRepository.deleteById(id);
    }

    private BranchResponse convertToResponse(Branch branch) {
        BranchResponse response = new BranchResponse();
        BeanUtils.copyProperties(branch, response);
        return response;
    }
}
