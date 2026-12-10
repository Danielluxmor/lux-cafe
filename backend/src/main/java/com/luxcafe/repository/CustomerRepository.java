package com.luxcafe.repository;

import com.luxcafe.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CustomerRepository extends JpaRepository<Customer, Long> {

    // Check duplicate email
    boolean existsByEmail(String email);

    // Check duplicate phone
    boolean existsByPhone(String phone);

    // Check duplicate email excluding current customer
    boolean existsByEmailAndIdNot(String email, Long id);

    // Check duplicate phone excluding current customer
    boolean existsByPhoneAndIdNot(String phone, Long id);

    // Search customers by name, email or phone
    @Query("""
        SELECT c FROM Customer c
        WHERE LOWER(c.name) LIKE LOWER(CONCAT('%', :keyword, '%'))
           OR LOWER(c.email) LIKE LOWER(CONCAT('%', :keyword, '%'))
           OR c.phone LIKE CONCAT('%', :keyword, '%')
        """)
    List<Customer> searchCustomers(@Param("keyword") String keyword);
}