package com.luxcafe.dto;

import java.math.BigDecimal;

public class AdminDashboardDTO {

    private long totalOrders;
    private long totalCustomers;
    private long totalFoodItems;

    private BigDecimal totalRevenue;

    private long pendingOrders;
    private long preparingOrders;
    private long completedOrders;

    public AdminDashboardDTO() {
    }

    public AdminDashboardDTO(
            long totalOrders,
            long totalCustomers,
            long totalFoodItems,
            BigDecimal totalRevenue,
            long pendingOrders,
            long preparingOrders,
            long completedOrders) {

        this.totalOrders = totalOrders;
        this.totalCustomers = totalCustomers;
        this.totalFoodItems = totalFoodItems;
        this.totalRevenue = totalRevenue;
        this.pendingOrders = pendingOrders;
        this.preparingOrders = preparingOrders;
        this.completedOrders = completedOrders;
    }

    public long getTotalOrders() {
        return totalOrders;
    }

    public long getTotalCustomers() {
        return totalCustomers;
    }

    public long getTotalFoodItems() {
        return totalFoodItems;
    }

    public BigDecimal getTotalRevenue() {
        return totalRevenue;
    }

    public long getPendingOrders() {
        return pendingOrders;
    }

    public long getPreparingOrders() {
        return preparingOrders;
    }

    public long getCompletedOrders() {
        return completedOrders;
    }
}