package com.luxcafe.service;

import com.luxcafe.entity.OrderItem;
import com.luxcafe.enums.OrderItemStatus;
import com.luxcafe.exception.ResourceNotFoundException;
import com.luxcafe.repository.OrderItemRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class WaiterService {

    private final OrderItemRepository orderItemRepository;

    public WaiterService(
            OrderItemRepository orderItemRepository) {

        this.orderItemRepository = orderItemRepository;
    }

    // GET ALL READY ITEMS
    @Transactional(readOnly = true)
    public List<OrderItem> getReadyItems() {

        return orderItemRepository
                .findWaiterReadyItemsWithFoodAndCategory(
                        OrderItemStatus.READY,
                        List.of("PENDING")
                );
    }

    // GET ALL SERVED ITEMS
    @Transactional(readOnly = true)
    public List<OrderItem> getServedItems() {

        return orderItemRepository
                .findWaiterServedItemsWithFoodAndCategory(
                        OrderItemStatus.SERVED
                );
    }

    // MARK FOOD ITEM AS SERVED
    @Transactional
    public OrderItem markServed(Long itemId) {

        OrderItem item = orderItemRepository
                .findKitchenItemById(itemId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Order item not found with ID: " + itemId
                        )
                );

        // VERIFY ORDER STATUS
        if (!"PENDING".equalsIgnoreCase(
                item.getOrder().getOrderStatus())) {

            throw new IllegalArgumentException(
                    "Only active orders can have items marked as served"
            );
        }

        // ONLY READY ITEMS CAN BE SERVED
        if (item.getItemStatus() != OrderItemStatus.READY) {

            throw new IllegalArgumentException(
                    "Only ready items can be marked as served"
            );
        }

        // UPDATE ITEM STATUS
        item.setItemStatus(OrderItemStatus.SERVED);

        return orderItemRepository.save(item);
    }
}