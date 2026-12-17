package com.luxcafe.service;

import com.luxcafe.dto.LoginRequest;
import com.luxcafe.dto.LoginResponse;
import com.luxcafe.dto.ChangePasswordRequest;
import com.luxcafe.entity.StaffUser;
import com.luxcafe.repository.StaffUserRepository;
import com.luxcafe.security.JwtService;

import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {

    private final StaffUserRepository staffUserRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final CustomUserDetailsService userDetailsService;

    public AuthService(
            StaffUserRepository staffUserRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            CustomUserDetailsService userDetailsService) {

        this.staffUserRepository = staffUserRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.userDetailsService = userDetailsService;
    }

    public LoginResponse login(LoginRequest request) {

        StaffUser staffUser = staffUserRepository
                .findByEmailAndActiveTrue(
                        request.getEmail().trim().toLowerCase()
                )
                .orElseThrow(() ->
                        new BadCredentialsException(
                                "Invalid email or password"
                        )
                );

        if (!passwordEncoder.matches(
                request.getPassword(),
                staffUser.getPassword())) {

            throw new BadCredentialsException(
                    "Invalid email or password"
            );
        }

        UserDetails userDetails =
                userDetailsService.loadUserByUsername(
                        staffUser.getEmail()
                );

        boolean mustChangePassword =
                staffUser.isMustChangePassword();

        String token = jwtService.generateToken(
                userDetails,
                mustChangePassword
        );

        return new LoginResponse(
                token,
                staffUser.getId(),
                staffUser.getFullName(),
                staffUser.getEmail(),
                staffUser.getRole().name(),
                mustChangePassword
        );
    }

    // Change password for the authenticated employee.
    public LoginResponse changePassword(
            String email,
            ChangePasswordRequest request) {

        StaffUser staffUser = staffUserRepository
                .findByEmailAndActiveTrue(email)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Active staff account not found"
                        )
                );

        // Verify current password.
        if (!passwordEncoder.matches(
                request.getCurrentPassword(),
                staffUser.getPassword())) {

            throw new BadCredentialsException(
                    "Current password is incorrect"
            );
        }

        // Prevent using the same password again.
        if (passwordEncoder.matches(
                request.getNewPassword(),
                staffUser.getPassword())) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "New password must be different from current password"
            );
        }

        // Encrypt and save the new password.
        staffUser.setPassword(
                passwordEncoder.encode(request.getNewPassword())
        );

        // Remove first-login restriction.
        staffUser.setMustChangePassword(false);

        StaffUser updatedStaff =
                staffUserRepository.save(staffUser);

        // Generate a normal JWT after password change.
        UserDetails userDetails =
                userDetailsService.loadUserByUsername(
                        updatedStaff.getEmail()
                );

        String token = jwtService.generateToken(
                userDetails,
                false
        );

        return new LoginResponse(
                token,
                updatedStaff.getId(),
                updatedStaff.getFullName(),
                updatedStaff.getEmail(),
                updatedStaff.getRole().name(),
                false
        );
    }
}