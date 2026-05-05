package com.rms.service;

import com.rms.dto.request.BranchRequest;
import com.rms.dto.response.BranchResponse;
import java.util.List;

public interface BranchService {
    List<BranchResponse> getAllBranches();
    List<BranchResponse> getMyBranches();
    BranchResponse getBranchById(Long id);
    BranchResponse createBranch(BranchRequest request);
    BranchResponse updateBranch(Long id, BranchRequest request);
    void deleteBranch(Long id);
}
