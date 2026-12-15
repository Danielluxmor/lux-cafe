package com.luxcafe.service;

import com.luxcafe.dto.AdminDashboardDTO;
import com.luxcafe.enums.OrderItemStatus;

import com.luxcafe.repository.OrderRepository;
import com.luxcafe.repository.CustomerRepository;
import com.luxcafe.repository.FoodItemRepository;
import com.luxcafe.repository.PaymentRepository;
import com.luxcafe.repository.OrderItemRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Service
public class AdminDashboardService {

    private final OrderRepository orderRepository;
    private final CustomerRepository customerRepository;
    private final FoodItemRepository foodItemRepository;
    private final PaymentRepository paymentRepository;
    private final OrderItemRepository orderItemRepository;

    public AdminDashboardService(
            OrderRepository orderRepository,
            CustomerRepository customerRepository,
            FoodItemRepository foodItemRepository,
            PaymentRepository paymentRepository,
            OrderItemRepository orderItemRepository) {

        this.orderRepository = orderRepository;
        this.customerRepository = customerRepository;
        this.foodItemRepository = foodItemRepository;
        this.paymentRepository = paymentRepository;
        this.orderItemRepository = orderItemRepository;
    }

    @Transactional(readOnly = true)
    public AdminDashboardDTO getDashboardSummary() {

        // TOTAL ORDERS
        long totalOrders = orderRepository.count();

        // TOTAL CUSTOMERS
        long totalCustomers = customerRepository.count();

        // TOTAL FOOD ITEMS
        long totalFoodItems = foodItemRepository.count();

        // TOTAL REVENUE FROM COMPLETED PAYMENTS
        BigDecimal totalRevenue =
                paymentRepository.calculateTotalRevenue("COMPLETED");

        if (totalRevenue == null) {
            totalRevenue = BigDecimal.ZERO;
        }

        // PENDING ORDERS
        long pendingOrders =
                orderRepository.countByOrderStatusIgnoreCase("PENDING");

        // PREPARING ORDERS (COUNT DISTINCT ORDERS)
        long preparingOrders =
                orderItemRepository.countDistinctOrdersByItemStatus(
                        OrderItemStatus.PREPARING
                );

        // COMPLETED ORDERS
        long completedOrders =
                orderRepository.countByOrderStatusIgnoreCase("COMPLETED");

        return new AdminDashboardDTO(
                totalOrders,
                totalCustomers,
                totalFoodItems,
                totalRevenue,
                pendingOrders,
                preparingOrders,
                completedOrders
        );
    }
}