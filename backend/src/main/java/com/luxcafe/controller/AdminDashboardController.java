package com.luxcafe.controller;

import com.luxcafe.dto.AdminDashboardDTO;
import com.luxcafe.service.AdminDashboardService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminDashboardController {

    private final AdminDashboardService adminDashboardService;

    public AdminDashboardController(
            AdminDashboardService adminDashboardService) {

        this.adminDashboardService = adminDashboardService;
    }

    // Get Admin Dashboard Summary
    @GetMapping("/dashboard")
    public ResponseEntity<AdminDashboardDTO> getDashboardSummary() {

        AdminDashboardDTO dashboard =
                adminDashboardService.getDashboardSummary();

        return ResponseEntity.ok(dashboard);
    }
}