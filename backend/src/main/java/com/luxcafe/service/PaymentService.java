
package com.luxcafe.service;

import com.luxcafe.entity.Order;
import com.luxcafe.entity.Payment;
import com.luxcafe.repository.OrderRepository;
import com.luxcafe.repository.PaymentRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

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

        if (orderId == null) {
            throw new IllegalArgumentException("Order ID is required");
        }

        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException(
                    "Payment amount must be greater than zero");
        }

        if (paymentMethod == null || paymentMethod.isBlank()) {
            throw new IllegalArgumentException(
                    "Payment method is required");
        }

        if (transactionId != null && !transactionId.isBlank()
                && paymentRepository.existsByTransactionId(transactionId)) {
            throw new IllegalArgumentException(
                    "Transaction ID already exists");
        }

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Order not found"));

        if (!"PENDING".equalsIgnoreCase(order.getOrderStatus())) {
            throw new IllegalArgumentException(
                    "Payment can only be created for pending orders");
        }

        if (amount.compareTo(order.getTotalAmount()) != 0) {
            throw new IllegalArgumentException(
                    "Payment amount must match order total");
        }

        Payment payment = new Payment();
        payment.setOrder(order);
        payment.setAmount(amount);
        payment.setPaymentMethod(paymentMethod);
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
        return paymentRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Payment not found"));
    }

    // GET PAYMENTS BY ORDER ID
    public List<Payment> getPaymentsByOrderId(Long orderId) {

        if (orderId == null || !orderRepository.existsById(orderId)) {
            throw new IllegalArgumentException("Order not found");
        }

        return paymentRepository.findByOrderId(orderId);
    }

    // UPDATE PAYMENT STATUS
    @Transactional
    public Payment updatePaymentStatus(Long paymentId, String status) {

        Payment payment = paymentRepository.findById(paymentId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Payment not found"));

        if (!"PENDING".equalsIgnoreCase(payment.getPaymentStatus())) {
            throw new IllegalArgumentException(
                    "Only pending payments can be updated");
        }

        if (status == null ||
                (!"COMPLETED".equalsIgnoreCase(status)
                && !"FAILED".equalsIgnoreCase(status))) {

            throw new IllegalArgumentException(
                    "Invalid payment status. Use COMPLETED or FAILED");
        }

        String updatedStatus = status.toUpperCase();

        payment.setPaymentStatus(updatedStatus);

        Order order = payment.getOrder();

        if ("COMPLETED".equals(updatedStatus)) {
            order.setOrderStatus("COMPLETED");
            orderRepository.save(order);
        }

        return paymentRepository.save(payment);
    }
}
