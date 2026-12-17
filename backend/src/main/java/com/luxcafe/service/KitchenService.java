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

    // GET ONLY PAID PENDING ITEMS
    @Transactional(readOnly = true)
    public List<OrderItem> getPendingItems() {

        return orderItemRepository
                .findKitchenItemsWithFoodAndCategory(
                        OrderItemStatus.PENDING,
                        List.of("PENDING")
                );
    }

    // GET ONLY PAID PREPARING ITEMS
    @Transactional(readOnly = true)
    public List<OrderItem> getPreparingItems() {

        return orderItemRepository
                .findKitchenItemsWithFoodAndCategory(
                        OrderItemStatus.PREPARING,
                        List.of("PENDING")
                );
    }

    // START FOOD PREPARATION
    @Transactional
    public OrderItem startPreparing(Long itemId) {

        OrderItem item = getPaidOrderItem(itemId);

        if (item.getItemStatus() != OrderItemStatus.PENDING) {

            throw new IllegalArgumentException(
                    "Only pending items can be moved to preparing"
            );
        }

        item.setItemStatus(OrderItemStatus.PREPARING);

        return orderItemRepository.save(item);
    }

    // MARK FOOD ITEM AS READY
    @Transactional
    public OrderItem markReady(Long itemId) {

        OrderItem item = getPaidOrderItem(itemId);

        if (item.getItemStatus() != OrderItemStatus.PREPARING) {

            throw new IllegalArgumentException(
                    "Only preparing items can be marked as ready"
            );
        }

        item.setItemStatus(OrderItemStatus.READY);

        OrderItem savedItem = orderItemRepository.save(item);

        // NOTIFY WAITER THAT FOOD IS READY
        notificationService.createFoodReadyNotifications(savedItem);

        return savedItem;
    }

    // FETCH ONLY SUCCESSFULLY PAID ORDER ITEMS
    private OrderItem getPaidOrderItem(Long itemId) {

        return orderItemRepository
                .findPaidKitchenItemById(itemId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Paid order item not found with ID: " + itemId
                        )
                );
    }
}