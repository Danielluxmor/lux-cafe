package com.luxcafe.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class StaffResponse {

    private Long id;
    private String employeeId;
    private String fullName;
    private String email;
    private String role;
    private String phoneNumber;
    private String department;
    private LocalDate joiningDate;
    private BigDecimal monthlySalary;
    private boolean active;
    private LocalDateTime createdAt;

    public StaffResponse(
            Long id,
            String employeeId,
            String fullName,
            String email,
            String role,
            String phoneNumber,
            String department,
            LocalDate joiningDate,
            BigDecimal monthlySalary,
            boolean active,
            LocalDateTime createdAt) {

        this.id = id;
        this.employeeId = employeeId;
        this.fullName = fullName;
        this.email = email;
        this.role = role;
        this.phoneNumber = phoneNumber;
        this.department = department;
        this.joiningDate = joiningDate;
        this.monthlySalary = monthlySalary;
        this.active = active;
        this.createdAt = createdAt;
    }

    public Long getId() {
        return id;
    }

    public String getEmployeeId() {
        return employeeId;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }

    public String getRole() {
        return role;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public String getDepartment() {
        return department;
    }

    public LocalDate getJoiningDate() {
        return joiningDate;
    }

    public BigDecimal getMonthlySalary() {
        return monthlySalary;
    }

    public boolean isActive() {
        return active;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}