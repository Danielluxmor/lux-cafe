package com.luxcafe.config;

import com.luxcafe.security.JwtAuthenticationFilter;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.http.HttpMethod;

import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;

import org.springframework.security.config.http.SessionCreationPolicy;

import org.springframework.security.core.userdetails.UserDetailsService;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    private final UserDetailsService userDetailsService;

    public SecurityConfig(
            JwtAuthenticationFilter jwtAuthenticationFilter,
            UserDetailsService userDetailsService) {

        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
        this.userDetailsService = userDetailsService;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationProvider authenticationProvider() {

        DaoAuthenticationProvider authProvider =
                new DaoAuthenticationProvider(userDetailsService);

        authProvider.setPasswordEncoder(passwordEncoder());

        return authProvider;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http) throws Exception {

        http
            // Disable CSRF for REST APIs
            .csrf(csrf -> csrf.disable())

            // JWT authentication is stateless
            .sessionManagement(session ->
                session.sessionCreationPolicy(
                    SessionCreationPolicy.STATELESS
                )
            )

            .authenticationProvider(authenticationProvider())

            .authorizeHttpRequests(auth -> auth

                // Allow Spring Boot error handling
                .requestMatchers("/error").permitAll()

                // Allow CORS preflight requests
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                // PUBLIC APIs
                .requestMatchers(
                    "/api/auth/login",
                    "/api/customers/register",
                    "/ws",
                    "/ws/**"
                ).permitAll()

                // Password change requires authentication
                .requestMatchers(
                    "/api/auth/change-password"
                ).authenticated()

                // CUSTOMERS CAN VIEW AVAILABLE MENU
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/food-items/available",
                    "/api/categories/active"
                ).permitAll()

                // CUSTOMERS CAN VIEW AVAILABLE TABLES
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/tables/status/AVAILABLE"
                ).permitAll()

                // ADMIN ONLY - MENU MANAGEMENT
                .requestMatchers(
                    "/api/food-items/**",
                    "/api/categories/**"
                ).hasRole("ADMIN")

                // ADMIN ONLY - ADMIN AND TABLE MANAGEMENT
                .requestMatchers(
                    "/api/admin/**",
                    "/api/tables/**"
                ).hasRole("ADMIN")

                // ADMIN ONLY - PAYMENT MANAGEMENT
                .requestMatchers(
                    "/api/payments/**"
                ).hasRole("ADMIN")

                // KITCHEN ONLY
                .requestMatchers(
                    "/api/kitchen/**"
                ).hasRole("KITCHEN")

                // WAITER ONLY
                .requestMatchers(
                    "/api/waiter/**"
                ).hasRole("WAITER")

                // ALL OTHER APIs REQUIRE AUTHENTICATION
                .anyRequest().authenticated()
            )

            // Add JWT filter
            .addFilterBefore(
                jwtAuthenticationFilter,
                UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }
}