package com.luxcafe.service;

import com.luxcafe.entity.OrderItem;
import com.luxcafe.enums.OrderItemStatus;
import com.luxcafe.exception.ResourceNotFoundException;
import com.luxcafe.repository.OrderItemRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class KitchenService {

    private final OrderItemRepository orderItemRepository;
    private final NotificationService notificationService;

    public KitchenService(
            OrderItemRepository orderItemRepository,
            NotificationService notificationService) {

        this.orderItemRepository = orderItemRepository;
        this.notificationService = notificationService;
    }

    // GET PENDING ITEMS FROM ACTIVE ORDERS
    @Transactional(readOnly = true)
    public List<OrderItem> getPendingItems() {

        return orderItemRepository
                .findByItemStatusAndOrder_OrderStatusIn(
                        OrderItemStatus.PENDING,
                        List.of("PENDING")
                );
    }

    // GET PREPARING ITEMS FROM ACTIVE ORDERS
    @Transactional(readOnly = true)
    public List<OrderItem> getPreparingItems() {

        return orderItemRepository
                .findByItemStatusAndOrder_OrderStatusIn(
                        OrderItemStatus.PREPARING,
                        List.of("PENDING")
                );
    }

    // START FOOD PREPARATION
    @Transactional
    public OrderItem startPreparing(Long itemId) {

        OrderItem item = getOrderItem(itemId);

        if (!"PENDING".equalsIgnoreCase(
                item.getOrder().getOrderStatus())) {

            throw new IllegalArgumentException(
                    "Only items from pending orders can be prepared"
            );
        }

        if (item.getItemStatus() != OrderItemStatus.PENDING) {

            throw new IllegalArgumentException(
                    "Only pending items can be moved to preparing"
            );
        }

        item.setItemStatus(OrderItemStatus.PREPARING);

        return orderItemRepository.save(item);
    }

    // MARK FOOD ITEM AS READY AND NOTIFY WAITERS
    @Transactional
    public OrderItem markReady(Long itemId) {

        OrderItem item = getOrderItem(itemId);

        if (!"PENDING".equalsIgnoreCase(
                item.getOrder().getOrderStatus())) {

            throw new IllegalArgumentException(
                    "Only active orders can have items marked ready"
            );
        }

        if (item.getItemStatus() != OrderItemStatus.PREPARING) {

            throw new IllegalArgumentException(
                    "Only preparing items can be marked as ready"
            );
        }

        item.setItemStatus(OrderItemStatus.READY);

        OrderItem savedItem = orderItemRepository.save(item);

        // CREATE NOTIFICATIONS FOR ACTIVE WAITERS
        notificationService.createFoodReadyNotifications(savedItem);

        return savedItem;
    }

    // FIND ORDER ITEM BY ID
    private OrderItem getOrderItem(Long itemId) {

        return orderItemRepository.findById(itemId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Order item not found with ID: " + itemId
                        )
                );
    }
}