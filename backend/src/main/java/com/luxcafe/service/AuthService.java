package com.luxcafe.service;

import com.luxcafe.dto.LoginRequest;
import com.luxcafe.dto.LoginResponse;
import com.luxcafe.entity.StaffUser;
import com.luxcafe.repository.StaffUserRepository;
import com.luxcafe.security.JwtService;

import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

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

        // Find active staff account
        StaffUser staffUser = staffUserRepository
                .findByEmailAndActiveTrue(
                        request.getEmail().trim()
                )
                .orElseThrow(() ->
                        new BadCredentialsException(
                                "Invalid email or password"
                        )
                );

        // Verify password using BCrypt
        if (!passwordEncoder.matches(
                request.getPassword(),
                staffUser.getPassword())) {

            throw new BadCredentialsException(
                    "Invalid email or password"
            );
        }

        // Load Spring Security user details
        UserDetails userDetails =
                userDetailsService.loadUserByUsername(
                        staffUser.getEmail()
                );

        // Generate JWT token
        String token = jwtService.generateToken(userDetails);

        // Return login response
        return new LoginResponse(
                token,
                staffUser.getId(),
                staffUser.getFullName(),
                staffUser.getEmail(),
                staffUser.getRole().name()
        );
    }
}