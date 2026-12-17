package com.luxcafe.repository;

import com.luxcafe.entity.StaffUser;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface StaffUserRepository extends JpaRepository<StaffUser, Long> {

    // Find staff by email
    Optional<StaffUser> findByEmail(String email);

    // Check whether email already exists
    boolean existsByEmail(String email);

    // Find active staff by email (login)
    Optional<StaffUser> findByEmailAndActiveTrue(String email);

    // Check whether employee ID already exists
    boolean existsByEmployeeId(String employeeId);
}