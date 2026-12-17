package com.luxcafe.repository;

import com.luxcafe.entity.OrderItem;
import com.luxcafe.enums.OrderItemStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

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

    // KITCHEN: FETCH ITEMS WITH FOOD, CATEGORY AND ORDER
    @Query("""
        SELECT oi
        FROM OrderItem oi
        JOIN FETCH oi.foodItem fi
        JOIN FETCH fi.category c
        JOIN FETCH oi.order o
        WHERE oi.itemStatus = :itemStatus
        AND o.orderStatus IN :orderStatuses
        """)
    List<OrderItem> findKitchenItemsWithFoodAndCategory(
            @Param("itemStatus") OrderItemStatus itemStatus,
            @Param("orderStatuses") List<String> orderStatuses
    );

    // KITCHEN: FETCH SINGLE ITEM WITH FOOD, CATEGORY AND ORDER
    @Query("""
        SELECT oi
        FROM OrderItem oi
        JOIN FETCH oi.foodItem fi
        JOIN FETCH fi.category c
        JOIN FETCH oi.order o
        WHERE oi.id = :itemId
        """)
    Optional<OrderItem> findKitchenItemById(
            @Param("itemId") Long itemId
    );

    // WAITER: FETCH READY ITEMS WITH FOOD, CATEGORY AND ORDER
    @Query("""
        SELECT oi
        FROM OrderItem oi
        JOIN FETCH oi.foodItem fi
        JOIN FETCH fi.category c
        JOIN FETCH oi.order o
        WHERE oi.itemStatus = :itemStatus
        AND o.orderStatus IN :orderStatuses
        """)
    List<OrderItem> findWaiterReadyItemsWithFoodAndCategory(
            @Param("itemStatus") OrderItemStatus itemStatus,
            @Param("orderStatuses") List<String> orderStatuses
    );

    // WAITER: FETCH SERVED ITEMS WITH FOOD AND CATEGORY
    @Query("""
        SELECT oi
        FROM OrderItem oi
        JOIN FETCH oi.foodItem fi
        JOIN FETCH fi.category c
        WHERE oi.itemStatus = :itemStatus
        """)
    List<OrderItem> findWaiterServedItemsWithFoodAndCategory(
            @Param("itemStatus") OrderItemStatus itemStatus
    );

    // EXISTING WAITER QUERY - PRESERVED
    List<OrderItem> findByItemStatusAndOrder_OrderStatusIn(
            OrderItemStatus itemStatus,
            List<String> orderStatuses
    );

    // ADMIN DASHBOARD: COUNT DISTINCT ORDERS BY ITEM STATUS
    @Query("""
        SELECT COUNT(DISTINCT oi.order.id)
        FROM OrderItem oi
        WHERE oi.itemStatus = :itemStatus
        """)
    long countDistinctOrdersByItemStatus(
            @Param("itemStatus") OrderItemStatus itemStatus
    );
}
