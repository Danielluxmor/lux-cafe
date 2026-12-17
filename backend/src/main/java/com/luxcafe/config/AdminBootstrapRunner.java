package com.luxcafe.config;

import com.luxcafe.entity.StaffUser;
import com.luxcafe.enums.UserRole;
import com.luxcafe.repository.StaffUserRepository;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
@ConditionalOnProperty(
    name = "app.admin.bootstrap.enabled",
    havingValue = "true"
)
public class AdminBootstrapRunner implements CommandLineRunner {

    private final StaffUserRepository staffUserRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.admin.name}")
    private String adminName;

    @Value("${app.admin.email}")
    private String adminEmail;

    @Value("${app.admin.password}")
    private String adminPassword;

    public AdminBootstrapRunner(
            StaffUserRepository staffUserRepository,
            PasswordEncoder passwordEncoder) {

        this.staffUserRepository = staffUserRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Generate a unique Admin employee ID
    private String generateEmployeeId() {

        String employeeId;

        do {
            String uniqueCode = UUID.randomUUID()
                    .toString()
                    .replace("-", "")
                    .toUpperCase();

            employeeId = "LUX-ADM-" + uniqueCode;

        } while (staffUserRepository.existsByEmployeeId(employeeId));

        return employeeId;
    }

    @Override
    public void run(String... args) {

        if (staffUserRepository.existsByEmail(adminEmail)) {
            System.out.println("ADMIN account already exists.");
            return;
        }

        StaffUser admin = new StaffUser();

        admin.setEmployeeId(generateEmployeeId());
        admin.setFullName(adminName);
        admin.setEmail(adminEmail.trim().toLowerCase());

        admin.setPassword(
            passwordEncoder.encode(adminPassword)
        );

        admin.setRole(UserRole.ADMIN);
        admin.setActive(true);

        staffUserRepository.save(admin);

        System.out.println(
            "Initial ADMIN account created successfully."
        );
    }
}