package com.luxcafe.controller;

import com.luxcafe.dto.LoginRequest;
import com.luxcafe.dto.LoginResponse;
import com.luxcafe.dto.ChangePasswordRequest;
import com.luxcafe.service.AuthService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // Employee/Admin login
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(
            @Valid @RequestBody LoginRequest request) {

        LoginResponse response = authService.login(request);

        return ResponseEntity.ok(response);
    }

    // Change password for authenticated employee
    @PostMapping("/change-password")
    public ResponseEntity<LoginResponse> changePassword(
            @Valid @RequestBody ChangePasswordRequest request,
            Authentication authentication) {

        String email = authentication.getName();

        LoginResponse response =
                authService.changePassword(email, request);

        return ResponseEntity.ok(response);
    }
}