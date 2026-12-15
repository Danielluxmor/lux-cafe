package com.luxcafe.repository;

import com.luxcafe.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    boolean existsByOrderNumber(String orderNumber);

    // Count orders by status
    long countByOrderStatusIgnoreCase(String orderStatus);

    // Check whether a table has other active orders
    boolean existsByRestaurantTable_IdAndOrderStatusIn(
            Long tableId,
            List<String> orderStatuses
    );
}