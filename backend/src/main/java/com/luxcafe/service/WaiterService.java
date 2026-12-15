package com.luxcafe.service;

import com.luxcafe.entity.OrderItem;
import com.luxcafe.entity.Order;
import com.luxcafe.entity.RestaurantTable;

import com.luxcafe.enums.OrderItemStatus;
import com.luxcafe.enums.TableStatus;

import com.luxcafe.exception.ResourceNotFoundException;

import com.luxcafe.repository.OrderItemRepository;
import com.luxcafe.repository.OrderRepository;
import com.luxcafe.repository.RestaurantTableRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class WaiterService {

    private final OrderItemRepository orderItemRepository;
    private final OrderRepository orderRepository;
    private final RestaurantTableRepository tableRepository;

    public WaiterService(
            OrderItemRepository orderItemRepository,
            OrderRepository orderRepository,
            RestaurantTableRepository tableRepository) {

        this.orderItemRepository = orderItemRepository;
        this.orderRepository = orderRepository;
        this.tableRepository = tableRepository;
    }

    // GET ALL READY ITEMS FROM ACTIVE ORDERS
    @Transactional(readOnly = true)
    public List<OrderItem> getReadyItems() {

        return orderItemRepository
                .findByItemStatusAndOrder_OrderStatusIn(
                        OrderItemStatus.READY,
                        List.of("PENDING")
                );
    }

    // GET ALL SERVED ITEMS
    @Transactional(readOnly = true)
    public List<OrderItem> getServedItems() {

        return orderItemRepository.findByItemStatus(
                OrderItemStatus.SERVED
        );
    }

    // MARK FOOD ITEM AS SERVED
    @Transactional
    public OrderItem markServed(Long itemId) {

        // FIND ORDER ITEM
        OrderItem item = orderItemRepository.findById(itemId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Order item not found with ID: " + itemId
                        )
                );

        // VALIDATE ITEM STATUS
        if (item.getItemStatus() != OrderItemStatus.READY) {

            throw new IllegalArgumentException(
                    "Only ready food items can be marked as served"
            );
        }

        // GET PARENT ORDER
        Order order = item.getOrder();

        // VALIDATE ORDER STATUS
        if (!"PENDING".equalsIgnoreCase(order.getOrderStatus())) {

            throw new IllegalArgumentException(
                    "Only items from active orders can be served"
            );
        }

        // UPDATE ITEM STATUS
        item.setItemStatus(OrderItemStatus.SERVED);

        OrderItem savedItem = orderItemRepository.save(item);

        Long orderId = order.getId();

        // COUNT ITEMS THAT ARE NOT YET SERVED
        long remainingItems =
                orderItemRepository.countByOrderIdAndItemStatusIn(
                        orderId,
                        List.of(
                                OrderItemStatus.PENDING,
                                OrderItemStatus.PREPARING,
                                OrderItemStatus.READY
                        )
                );

        // COMPLETE ORDER WHEN ALL ITEMS ARE SERVED
        if (remainingItems == 0) {

            order.setOrderStatus("COMPLETED");

            orderRepository.saveAndFlush(order);

            // RELEASE RESTAURANT TABLE
            RestaurantTable table = order.getRestaurantTable();

            if (table != null) {

                Long tableId = table.getId();

                // CHECK OTHER ACTIVE ORDERS ON THE SAME TABLE
                boolean hasOtherActiveOrders =
                        orderRepository
                                .existsByRestaurantTable_IdAndOrderStatusIn(
                                        tableId,
                                        List.of("PENDING")
                                );

                // RELEASE TABLE ONLY WHEN NO ACTIVE ORDERS EXIST
                if (!hasOtherActiveOrders) {

                    table.setStatus(TableStatus.AVAILABLE);

                    tableRepository.save(table);
                }
            }
        }

        return savedItem;
    }
}