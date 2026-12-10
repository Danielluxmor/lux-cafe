
package com.luxcafe.service;

import com.luxcafe.entity.Order;
import com.luxcafe.entity.OrderItem;
import com.luxcafe.entity.FoodItem;

import com.luxcafe.exception.ResourceNotFoundException;

import com.luxcafe.repository.OrderRepository;
import com.luxcafe.repository.OrderItemRepository;
import com.luxcafe.repository.FoodItemRepository;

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

    public OrderService(
            OrderRepository orderRepository,
            OrderItemRepository orderItemRepository,
            FoodItemRepository foodItemRepository) {

        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.foodItemRepository = foodItemRepository;
    }

    // CREATE ORDER
    @Transactional
    public Order createOrder(List<OrderItem> items) {

        if (items == null || items.isEmpty()) {
            throw new IllegalArgumentException(
                    "Order must contain at least one food item");
        }

        Order order = new Order();

        order.setOrderNumber("ORD-" + UUID.randomUUID());
        order.setOrderStatus("PENDING");
        order.setTotalAmount(BigDecimal.ZERO);

        Order savedOrder = orderRepository.save(order);

        BigDecimal total = BigDecimal.ZERO;

        for (OrderItem item : items) {

            if (item == null) {
                throw new IllegalArgumentException(
                        "Order item cannot be null");
            }

            if (item.getQuantity() == null ||
                    item.getQuantity() <= 0) {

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

            orderItemRepository.save(item);

            total = total.add(subtotal);
        }

        savedOrder.setTotalAmount(total);

        return orderRepository.save(savedOrder);
    }

    // GET ALL ORDERS
    public List<Order> getAllOrders() {

        return orderRepository.findAll();
    }

    // GET ORDER BY ID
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

        order.setOrderStatus(newStatus);

        return orderRepository.save(order);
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

        order.setOrderStatus("CANCELLED");

        orderRepository.save(order);
    }
}
