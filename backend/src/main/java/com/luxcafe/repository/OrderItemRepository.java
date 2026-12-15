package com.luxcafe.repository;

import com.luxcafe.entity.OrderItem;
import com.luxcafe.enums.OrderItemStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {

    List<OrderItem> findByOrderId(Long orderId);

    List<OrderItem> findByItemStatus(OrderItemStatus itemStatus);

    List<OrderItem> findByOrderIdAndItemStatus(
            Long orderId,
            OrderItemStatus itemStatus
    );

    // COUNT ITEMS BY ORDER ID AND EXCLUDE ONE STATUS
    long countByOrderIdAndItemStatusNot(
            Long orderId,
            OrderItemStatus itemStatus
    );

    // COUNT ITEMS BY ORDER ID AND MULTIPLE STATUSES
    long countByOrderIdAndItemStatusIn(
            Long orderId,
            List<OrderItemStatus> statuses
    );

    // KITCHEN AND WAITER: FIND ITEMS BY ITEM STATUS AND ORDER STATUS
    List<OrderItem> findByItemStatusAndOrder_OrderStatusIn(
            OrderItemStatus itemStatus,
            List<String> orderStatuses
    );

    // ADMIN DASHBOARD: COUNT DISTINCT ORDERS WITH SPECIFIC ITEM STATUS
    @Query("""
        SELECT COUNT(DISTINCT oi.order.id)
        FROM OrderItem oi
        WHERE oi.itemStatus = :itemStatus
        """)
    long countDistinctOrdersByItemStatus(
            @Param("itemStatus") OrderItemStatus itemStatus
    );
}