package com.luxcafe.service;

import com.luxcafe.entity.Customer;
import com.luxcafe.repository.CustomerRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CustomerService {

    private final CustomerRepository customerRepository;

    public CustomerService(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    // CREATE CUSTOMER
    @Transactional
    public Customer createCustomer(Customer customer) {

        if (customer.getName() == null || customer.getName().isBlank()) {
            throw new IllegalArgumentException("Customer name is required");
        }

        if (customer.getEmail() == null || customer.getEmail().isBlank()) {
            throw new IllegalArgumentException("Customer email is required");
        }

        if (customer.getPhone() == null || customer.getPhone().isBlank()) {
            throw new IllegalArgumentException("Customer phone is required");
        }

        if (customerRepository.existsByEmail(customer.getEmail())) {
            throw new IllegalArgumentException("Email already exists");
        }

        if (customerRepository.existsByPhone(customer.getPhone())) {
            throw new IllegalArgumentException("Phone number already exists");
        }

        return customerRepository.save(customer);
    }

    // GET ALL CUSTOMERS
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    // GET CUSTOMER BY ID
    public Customer getCustomerById(Long id) {
        return customerRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Customer not found"));
    }

    // UPDATE CUSTOMER
    @Transactional
    public Customer updateCustomer(Long id, Customer updatedCustomer) {

        Customer customer = getCustomerById(id);

        if (updatedCustomer.getName() == null ||
                updatedCustomer.getName().isBlank()) {
            throw new IllegalArgumentException("Customer name is required");
        }

        if (updatedCustomer.getEmail() == null ||
                updatedCustomer.getEmail().isBlank()) {
            throw new IllegalArgumentException("Customer email is required");
        }

        if (updatedCustomer.getPhone() == null ||
                updatedCustomer.getPhone().isBlank()) {
            throw new IllegalArgumentException("Customer phone is required");
        }

        if (customerRepository.existsByEmailAndIdNot(
                updatedCustomer.getEmail(), id)) {
            throw new IllegalArgumentException("Email already exists");
        }

        if (customerRepository.existsByPhoneAndIdNot(
                updatedCustomer.getPhone(), id)) {
            throw new IllegalArgumentException("Phone number already exists");
        }

        customer.setName(updatedCustomer.getName());
        customer.setEmail(updatedCustomer.getEmail());
        customer.setPhone(updatedCustomer.getPhone());
        customer.setAddress(updatedCustomer.getAddress());

        return customerRepository.save(customer);
    }

    // DELETE CUSTOMER
    @Transactional
    public void deleteCustomer(Long id) {

        Customer customer = getCustomerById(id);
        customerRepository.delete(customer);
    }

    // SEARCH CUSTOMER
    public List<Customer> searchCustomers(String keyword) {

        if (keyword == null || keyword.isBlank()) {
            throw new IllegalArgumentException("Search keyword is required");
        }

        return customerRepository.searchCustomers(keyword.trim());
    }
}