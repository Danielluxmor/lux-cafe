package com.luxcafe.controller;

import com.luxcafe.entity.Order;
import com.luxcafe.entity.OrderItem;
import com.luxcafe.service.OrderService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // CREATE TAKEAWAY OR DINE-IN ORDER
    @PostMapping
    public ResponseEntity<Order> createOrder(
            @RequestParam(required = false) Long tableId,
            @RequestBody List<OrderItem> items) {

        Order order = orderService.createOrder(items, tableId);

        return new ResponseEntity<>(order, HttpStatus.CREATED);
    }

    // GET ALL ORDERS
    @GetMapping
    public ResponseEntity<List<Order>> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }

    // GET ORDER BY ID
    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrderById(
            @PathVariable Long id) {

        return ResponseEntity.ok(orderService.getOrderById(id));
    }

    // UPDATE ORDER STATUS
    @PutMapping("/{id}/status")
    public ResponseEntity<Order> updateOrderStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {

        Order order = orderService.updateOrderStatus(
                id, request.get("status"));

        return ResponseEntity.ok(order);
    }

    // CANCEL ORDER
    @PutMapping("/{id}/cancel")
    public ResponseEntity<String> cancelOrder(
            @PathVariable Long id) {

        orderService.cancelOrder(id);

        return ResponseEntity.ok("Order cancelled successfully");
    }
}