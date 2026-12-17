package com.luxcafe.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {

        registry.addMapping("/api/**")

                // Allow frontend applications
                .allowedOrigins(
                        "http://localhost:5173",
                        "http://localhost:5174"
                )

                // Allow HTTP methods
                .allowedMethods(
                        "GET",
                        "POST",
                        "PUT",
                        "PATCH",
                        "DELETE",
                        "OPTIONS"
                )

                // Allow request headers including JWT Authorization
                .allowedHeaders("*")

                .allowCredentials(false)

                .maxAge(3600);
    }
}