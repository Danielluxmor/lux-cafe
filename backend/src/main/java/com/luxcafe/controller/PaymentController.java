package com.luxcafe.controller;

import com.luxcafe.entity.Payment;
import com.luxcafe.service.PaymentService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    // Create Payment
    @PostMapping
    public ResponseEntity<Payment> createPayment(
            @RequestBody Map<String, String> request) {

        Long orderId = Long.valueOf(request.get("orderId"));

        BigDecimal amount =
                new BigDecimal(request.get("amount"));

        String paymentMethod = request.get("paymentMethod");
        String transactionId = request.get("transactionId");

        Payment payment = paymentService.createPayment(
                orderId,
                amount,
                paymentMethod,
                transactionId
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(payment);
    }

    // Get All Payments
    @GetMapping
    public ResponseEntity<List<Payment>> getAllPayments() {

        return ResponseEntity.ok(
                paymentService.getAllPayments()
        );
    }

    // Get Payment By ID
    @GetMapping("/{id}")
    public ResponseEntity<Payment> getPaymentById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                paymentService.getPaymentById(id)
        );
    }

    // Get Payments By Order ID
    @GetMapping("/order/{orderId}")
    public ResponseEntity<List<Payment>> getPaymentsByOrderId(
            @PathVariable Long orderId) {

        return ResponseEntity.ok(
                paymentService.getPaymentsByOrderId(orderId)
        );
    }

    // Update Payment Status
    @PutMapping("/{id}/status")
    public ResponseEntity<Payment> updatePaymentStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {

        String status = request.get("status");

        Payment payment = paymentService.updatePaymentStatus(
                id,
                status
        );

        return ResponseEntity.ok(payment);
    }
}