package com.luxcafe.repository;

import com.luxcafe.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.util.List;

public interface PaymentRepository extends JpaRepository<Payment, Long> {

    List<Payment> findByOrderId(Long orderId);

    boolean existsByTransactionId(String transactionId);

    boolean existsByOrderIdAndPaymentStatusIgnoreCase(
        Long orderId,
        String paymentStatus);

    // Calculate revenue from completed payments
    @Query("""
        SELECT COALESCE(SUM(p.amount), 0)
        FROM Payment p
        WHERE UPPER(p.paymentStatus) = UPPER(:paymentStatus)
        """)
    BigDecimal calculateTotalRevenue(
            @Param("paymentStatus") String paymentStatus);
}