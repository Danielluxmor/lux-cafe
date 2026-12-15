package com.luxcafe.service;

import com.luxcafe.entity.Order;
import com.luxcafe.entity.Payment;
import com.luxcafe.repository.OrderRepository;
import com.luxcafe.repository.PaymentRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Locale;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final OrderRepository orderRepository;

    public PaymentService(
            PaymentRepository paymentRepository,
            OrderRepository orderRepository) {

        this.paymentRepository = paymentRepository;
        this.orderRepository = orderRepository;
    }

    // CREATE PAYMENT
    @Transactional
    public Payment createPayment(
            Long orderId,
            BigDecimal amount,
            String paymentMethod,
            String transactionId) {

        // Validate Order ID
        if (orderId == null) {
            throw new IllegalArgumentException(
                    "Order ID is required");
        }

        // Validate Amount
        if (amount == null ||
                amount.compareTo(BigDecimal.ZERO) <= 0) {

            throw new IllegalArgumentException(
                    "Payment amount must be greater than zero");
        }

        // Validate Payment Method
        if (paymentMethod == null ||
                paymentMethod.isBlank()) {

            throw new IllegalArgumentException(
                    "Payment method is required");
        }

        // Normalize Transaction ID
        if (transactionId != null) {
            transactionId = transactionId.trim();

            if (transactionId.isEmpty()) {
                transactionId = null;
            }
        }

        // Check Duplicate Transaction ID
        if (transactionId != null &&
                paymentRepository.existsByTransactionId(transactionId)) {

            throw new IllegalArgumentException(
                    "Transaction ID already exists");
        }

        // Find Order
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Order not found"));

        // Validate Order Status
        if (!"PENDING".equalsIgnoreCase(
                order.getOrderStatus())) {

            throw new IllegalArgumentException(
                    "Payment can only be created for pending orders");
        }

        // Validate Order Total
        if (order.getTotalAmount() == null ||
                amount.compareTo(order.getTotalAmount()) != 0) {

            throw new IllegalArgumentException(
                    "Payment amount must match order total");
        }

        // Prevent Multiple Pending Payments
        if (paymentRepository
                .existsByOrderIdAndPaymentStatusIgnoreCase(
                        orderId, "PENDING")) {

            throw new IllegalArgumentException(
                    "A pending payment already exists for this order");
        }

        // Prevent Multiple Completed Payments
        if (paymentRepository
                .existsByOrderIdAndPaymentStatusIgnoreCase(
                        orderId, "COMPLETED")) {

            throw new IllegalArgumentException(
                    "This order has already been paid");
        }

        // Create Payment
        Payment payment = new Payment();

        payment.setOrder(order);
        payment.setAmount(amount);
        payment.setPaymentMethod(paymentMethod.trim());
        payment.setPaymentStatus("PENDING");
        payment.setTransactionId(transactionId);

        return paymentRepository.save(payment);
    }

    // GET ALL PAYMENTS
    public List<Payment> getAllPayments() {

        return paymentRepository.findAll();
    }

    // GET PAYMENT BY ID
    public Payment getPaymentById(Long id) {

        if (id == null) {
            throw new IllegalArgumentException(
                    "Payment ID is required");
        }

        return paymentRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Payment not found"));
    }

    // GET PAYMENTS BY ORDER ID
    public List<Payment> getPaymentsByOrderId(Long orderId) {

        if (orderId == null ||
                !orderRepository.existsById(orderId)) {

            throw new IllegalArgumentException(
                    "Order not found");
        }

        return paymentRepository.findByOrderId(orderId);
    }

    // UPDATE PAYMENT STATUS
    @Transactional
    public Payment updatePaymentStatus(
            Long paymentId,
            String status) {

        // Find Payment
        Payment payment = paymentRepository.findById(paymentId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Payment not found"));

        // Only PENDING Payments Can Be Updated
        if (!"PENDING".equalsIgnoreCase(
                payment.getPaymentStatus())) {

            throw new IllegalArgumentException(
                    "Only pending payments can be updated");
        }

        // Validate New Status
        if (status == null ||
                (!"COMPLETED".equalsIgnoreCase(status) &&
                 !"FAILED".equalsIgnoreCase(status))) {

            throw new IllegalArgumentException(
                    "Invalid payment status. Use COMPLETED or FAILED");
        }

        String updatedStatus = status.trim()
                .toUpperCase(Locale.ROOT);

        payment.setPaymentStatus(updatedStatus);

        return paymentRepository.save(payment);
    }
}