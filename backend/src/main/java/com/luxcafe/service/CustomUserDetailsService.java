package com.luxcafe.service;

import com.luxcafe.entity.StaffUser;
import com.luxcafe.repository.StaffUserRepository;

import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

import org.springframework.stereotype.Service;

import java.util.Collections;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    private final StaffUserRepository staffUserRepository;

    public CustomUserDetailsService(StaffUserRepository staffUserRepository) {
        this.staffUserRepository = staffUserRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String email)
            throws UsernameNotFoundException {

        StaffUser staffUser = staffUserRepository
                .findByEmailAndActiveTrue(email)
                .orElseThrow(() ->
                        new UsernameNotFoundException(
                                "Staff account not found or inactive: " + email
                        )
                );

        return new User(
                staffUser.getEmail(),
                staffUser.getPassword(),
                Collections.singletonList(
                        new SimpleGrantedAuthority(
                                "ROLE_" + staffUser.getRole().name()
                        )
                )
        );
    }
}