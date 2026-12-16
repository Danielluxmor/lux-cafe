package com.luxcafe.service;

import com.luxcafe.enums.OrderItemStatus;
import com.luxcafe.enums.TableStatus;

import com.luxcafe.entity.Order;
import com.luxcafe.entity.OrderItem;
import com.luxcafe.entity.FoodItem;
import com.luxcafe.entity.RestaurantTable;

import com.luxcafe.exception.ResourceNotFoundException;

import com.luxcafe.repository.OrderRepository;
import com.luxcafe.repository.OrderItemRepository;
import com.luxcafe.repository.FoodItemRepository;
import com.luxcafe.repository.RestaurantTableRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;
import java.util.Locale;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final FoodItemRepository foodItemRepository;
    private final RestaurantTableRepository tableRepository;

    public OrderService(
            OrderRepository orderRepository,
            OrderItemRepository orderItemRepository,
            FoodItemRepository foodItemRepository,
            RestaurantTableRepository tableRepository) {

        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.foodItemRepository = foodItemRepository;
        this.tableRepository = tableRepository;
    }

    // CREATE TAKEAWAY ORDER
    @Transactional
    public Order createOrder(List<OrderItem> items) {

        return createOrder(items, null);
    }

    // CREATE DINE-IN OR TAKEAWAY ORDER
    @Transactional
    public Order createOrder(List<OrderItem> items, Long tableId) {

        if (items == null || items.isEmpty()) {
            throw new IllegalArgumentException(
                    "Order must contain at least one food item");
        }

        RestaurantTable restaurantTable = null;

        if (tableId != null) {

            restaurantTable = tableRepository.findById(tableId)
                    .orElseThrow(() ->
                            new ResourceNotFoundException(
                                    "Table not found with ID: " + tableId));

            if (restaurantTable.getStatus() != TableStatus.AVAILABLE) {
                throw new IllegalArgumentException(
                        "Selected table is not available");
            }
        }

        Order order = new Order();

        order.setOrderNumber("ORD-" + UUID.randomUUID());
        order.setOrderStatus("PENDING");
        order.setTotalAmount(BigDecimal.ZERO);
        order.setRestaurantTable(restaurantTable);

        Order savedOrder = orderRepository.save(order);

        BigDecimal total = BigDecimal.ZERO;

        for (OrderItem item : items) {

            if (item == null) {
                throw new IllegalArgumentException(
                        "Order item cannot be null");
            }

            if (item.getQuantity() == null || item.getQuantity() <= 0) {
                throw new IllegalArgumentException(
                        "Quantity must be greater than zero");
            }

            if (item.getFoodItem() == null ||
                    item.getFoodItem().getId() == null) {
                throw new IllegalArgumentException(
                        "Food item ID is required");
            }

            Long foodItemId = item.getFoodItem().getId();

            FoodItem foodItem = foodItemRepository.findById(foodItemId)
                    .orElseThrow(() ->
                            new ResourceNotFoundException(
                                    "Food item not found with ID: " + foodItemId));

            if (!Boolean.TRUE.equals(foodItem.getAvailable())) {
                throw new IllegalArgumentException(
                        foodItem.getName() + " is currently unavailable");
            }

            BigDecimal price = foodItem.getPrice();

            if (price == null ||
                    price.compareTo(BigDecimal.ZERO) <= 0) {
                throw new IllegalArgumentException(
                        "Invalid price for food item: " + foodItem.getName());
            }

            BigDecimal subtotal = price.multiply(
                    BigDecimal.valueOf(item.getQuantity()));

            item.setOrder(savedOrder);
            item.setFoodItem(foodItem);
            item.setPrice(price);
            item.setSubtotal(subtotal);
            item.setItemStatus(OrderItemStatus.PENDING);

            orderItemRepository.save(item);

            total = total.add(subtotal);
        }

        savedOrder.setTotalAmount(total);

        Order finalOrder = orderRepository.save(savedOrder);

        if (restaurantTable != null) {

            restaurantTable.setStatus(TableStatus.OCCUPIED);

            tableRepository.save(restaurantTable);
        }

        return finalOrder;
    }

    // GET ALL ORDERS
    @Transactional(readOnly = true)
    public List<Order> getAllOrders() {

        return orderRepository.findAll();
    }

    // GET ORDER BY ID
    @Transactional(readOnly = true)
    public Order getOrderById(Long id) {

        return orderRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Order not found with ID: " + id));
    }

    // UPDATE ORDER STATUS
    @Transactional
    public Order updateOrderStatus(Long id, String status) {

        if (status == null || status.trim().isEmpty()) {
            throw new IllegalArgumentException(
                    "Order status is required");
        }

        String newStatus = status.trim().toUpperCase(Locale.ROOT);

        if (!List.of("PENDING", "COMPLETED", "CANCELLED")
                .contains(newStatus)) {

            throw new IllegalArgumentException(
                    "Invalid order status. Allowed: PENDING, COMPLETED, CANCELLED");
        }

        Order order = getOrderById(id);

        String currentStatus = order.getOrderStatus();

        if ("CANCELLED".equalsIgnoreCase(currentStatus)) {

            throw new IllegalArgumentException(
                    "Cancelled order cannot be updated");
        }

        if ("COMPLETED".equalsIgnoreCase(currentStatus)
                && !"COMPLETED".equals(newStatus)) {

            throw new IllegalArgumentException(
                    "Completed order cannot change its status");
        }

        // HANDLE CANCELLATION THROUGH THE SAME BUSINESS RULES
        if ("CANCELLED".equals(newStatus)) {

            cancelOrderItems(order);

            order.setOrderStatus("CANCELLED");

            Order cancelledOrder = orderRepository.save(order);

            releaseTableIfNoActiveOrders(order);

            return cancelledOrder;
        }

        // VALIDATE ITEMS BEFORE COMPLETING ORDER
        if ("COMPLETED".equals(newStatus)) {

            List<OrderItem> items =
                    orderItemRepository.findByOrderId(id);

            if (items.isEmpty()) {

                throw new IllegalArgumentException(
                        "Order without items cannot be completed");
            }

            boolean allServed = items.stream()
                    .allMatch(item ->
                            item.getItemStatus() == OrderItemStatus.SERVED);

            if (!allServed) {

                throw new IllegalArgumentException(
                        "Order cannot be completed until all items are served");
            }
        }

        order.setOrderStatus(newStatus);

        Order updatedOrder = orderRepository.save(order);

        if ("COMPLETED".equals(newStatus)) {

            releaseTableIfNoActiveOrders(order);
        }

        return updatedOrder;
    }

    // CANCEL ORDER
    @Transactional
    public void cancelOrder(Long id) {

        Order order = getOrderById(id);

        if ("CANCELLED".equalsIgnoreCase(order.getOrderStatus())) {

            throw new IllegalArgumentException(
                    "Order is already cancelled");
        }

        if ("COMPLETED".equalsIgnoreCase(order.getOrderStatus())) {

            throw new IllegalArgumentException(
                    "Completed order cannot be cancelled");
        }

        // CANCEL ALL UNSERVED ITEMS
        cancelOrderItems(order);

        // UPDATE ORDER STATUS
        order.setOrderStatus("CANCELLED");

        orderRepository.save(order);

        // RELEASE RESTAURANT TABLE
        releaseTableIfNoActiveOrders(order);
    }

    // CANCEL ALL ITEMS EXCEPT ALREADY SERVED ITEMS
    private void cancelOrderItems(Order order) {

        List<OrderItem> items =
                orderItemRepository.findByOrderId(order.getId());

        for (OrderItem item : items) {

            if (item.getItemStatus() != OrderItemStatus.SERVED) {

                item.setItemStatus(OrderItemStatus.CANCELLED);
            }
        }

        orderItemRepository.saveAll(items);
    }

    // RELEASE TABLE ONLY WHEN NO OTHER ACTIVE ORDERS EXIST
    private void releaseTableIfNoActiveOrders(Order order) {

        RestaurantTable restaurantTable = order.getRestaurantTable();

        if (restaurantTable == null) {
            return;
        }

        Long tableId = restaurantTable.getId();

        boolean hasActiveOrders =
                orderRepository.existsByRestaurantTable_IdAndOrderStatusIn(
                        tableId,
                        List.of("PENDING")
                );

        if (!hasActiveOrders
                && restaurantTable.getStatus() == TableStatus.OCCUPIED) {

            restaurantTable.setStatus(TableStatus.AVAILABLE);

            tableRepository.save(restaurantTable);
        }
    }
}