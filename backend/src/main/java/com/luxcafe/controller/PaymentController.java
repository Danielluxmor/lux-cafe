package com.luxcafe.controller;

import com.luxcafe.entity.Payment;
import com.luxcafe.service.PaymentService;

import jakarta.validation.constraints.NotBlank;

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

    // CREATE PAYMENT
    @PostMapping
    public ResponseEntity<Payment> createPayment(
            @RequestBody Map<String, String> request) {

        if (request.get("orderId") == null ||
                request.get("amount") == null) {

            throw new IllegalArgumentException(
                    "Order ID and amount are required");
        }

        Long orderId;
        BigDecimal amount;

        try {
            orderId = Long.valueOf(request.get("orderId"));
            amount = new BigDecimal(request.get("amount"));
        } catch (NumberFormatException exception) {
            throw new IllegalArgumentException(
                    "Invalid order ID or payment amount");
        }

        Payment payment = paymentService.createPayment(
                orderId,
                amount,
                request.get("paymentMethod"),
                request.get("transactionId")
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(payment);
    }

    // GET ALL PAYMENTS
    @GetMapping
    public ResponseEntity<List<Payment>> getAllPayments() {

        return ResponseEntity.ok(
                paymentService.getAllPayments()
        );
    }

    // GET PAYMENT BY ID
    @GetMapping("/{id}")
    public ResponseEntity<Payment> getPaymentById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                paymentService.getPaymentById(id)
        );
    }

    // GET PAYMENTS BY ORDER ID
    @GetMapping("/order/{orderId}")
    public ResponseEntity<List<Payment>> getPaymentsByOrderId(
            @PathVariable Long orderId) {

        return ResponseEntity.ok(
                paymentService.getPaymentsByOrderId(orderId)
        );
    }

    // UPDATE PAYMENT STATUS
    @PutMapping("/{id}/status")
    public ResponseEntity<Payment> updatePaymentStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {

        Payment payment = paymentService.updatePaymentStatus(
                id,
                request.get("status")
        );

        return ResponseEntity.ok(payment);
    }
}