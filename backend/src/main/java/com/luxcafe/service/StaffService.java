package com.luxcafe.service;

import com.luxcafe.dto.StaffCreateRequest;
import com.luxcafe.dto.StaffResponse;
import com.luxcafe.entity.StaffUser;
import com.luxcafe.repository.StaffUserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class StaffService {

    private final StaffUserRepository staffUserRepository;
    private final PasswordEncoder passwordEncoder;

    public StaffService(
            StaffUserRepository staffUserRepository,
            PasswordEncoder passwordEncoder) {

        this.staffUserRepository = staffUserRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Create new staff account
    public StaffResponse createStaff(StaffCreateRequest request) {

        String email = request.getEmail().trim().toLowerCase();

        if (staffUserRepository.existsByEmail(email)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email address already exists"
            );
        }

        StaffUser staffUser = new StaffUser();

        staffUser.setFullName(request.getFullName().trim());
        staffUser.setEmail(email);

        // Encrypt password using BCrypt
        staffUser.setPassword(
                passwordEncoder.encode(request.getPassword())
        );

        staffUser.setRole(request.getRole());
        staffUser.setActive(true);

        StaffUser savedStaff =
                staffUserRepository.save(staffUser);

        return convertToResponse(savedStaff);
    }

    // Get all staff accounts
    public List<StaffResponse> getAllStaff() {

        return staffUserRepository.findAll()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get staff by ID
    public StaffResponse getStaffById(Long id) {

        StaffUser staffUser = staffUserRepository.findById(id)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Staff account not found"
                        )
                );

        return convertToResponse(staffUser);
    }

    // Activate or deactivate staff
    public StaffResponse updateStaffStatus(
            Long id,
            boolean active) {

        StaffUser staffUser = staffUserRepository.findById(id)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Staff account not found"
                        )
                );

        staffUser.setActive(active);

        StaffUser updatedStaff =
                staffUserRepository.save(staffUser);

        return convertToResponse(updatedStaff);
    }

    // Convert entity to safe response DTO
    private StaffResponse convertToResponse(StaffUser staffUser) {

        return new StaffResponse(
                staffUser.getId(),
                staffUser.getFullName(),
                staffUser.getEmail(),
                staffUser.getRole().name(),
                staffUser.isActive(),
                staffUser.getCreatedAt()
        );
    }
}