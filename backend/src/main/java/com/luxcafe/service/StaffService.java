package com.luxcafe.service;

import com.luxcafe.dto.StaffCreateRequest;
import com.luxcafe.dto.StaffResponse;
import com.luxcafe.entity.StaffUser;
import com.luxcafe.enums.UserRole;
import com.luxcafe.repository.StaffUserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.UUID;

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

    // Generate unique employee ID
    private String generateEmployeeId(UserRole role) {

        String prefix = switch (role) {

            case ADMIN -> "ADM";

            case KITCHEN -> "KIT";

            case WAITER -> "WAI";
        };

        String employeeId;

        do {
            String uniqueCode = UUID.randomUUID()
                    .toString()
                    .replace("-", "")
                    .toUpperCase();

            employeeId = "LUX-" + prefix + "-" + uniqueCode;

        } while (staffUserRepository.existsByEmployeeId(employeeId));

        return employeeId;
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

        // Automatically generate employee ID
        staffUser.setEmployeeId(
                generateEmployeeId(request.getRole())
        );

        staffUser.setFullName(request.getFullName().trim());

        staffUser.setEmail(email);

        // Encrypt password using BCrypt
        staffUser.setPassword(
                passwordEncoder.encode(request.getPassword())
        );

        staffUser.setRole(request.getRole());

        // Save additional employee details
        staffUser.setPhoneNumber(request.getPhoneNumber());

        staffUser.setDepartment(request.getDepartment());

        staffUser.setJoiningDate(request.getJoiningDate());

        staffUser.setMonthlySalary(request.getMonthlySalary());

        staffUser.setActive(true);

        // Require Kitchen and Waiter employees to change
// their temporary password during first login.
staffUser.setMustChangePassword(
        request.getRole() == UserRole.KITCHEN ||
        request.getRole() == UserRole.WAITER
);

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
                staffUser.getEmployeeId(),
                staffUser.getFullName(),
                staffUser.getEmail(),
                staffUser.getRole().name(),
                staffUser.getPhoneNumber(),
                staffUser.getDepartment(),
                staffUser.getJoiningDate(),
                staffUser.getMonthlySalary(),
                staffUser.isActive(),
                staffUser.getCreatedAt()
        );
    }
}