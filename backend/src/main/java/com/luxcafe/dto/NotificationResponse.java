package com.luxcafe.dto;

import java.time.LocalDateTime;

public class NotificationResponse {

    private Long id;
    private String message;
    private String notificationType;
    private boolean read;
    private LocalDateTime createdAt;

    private Long orderItemId;
    private String foodName;
    private Integer quantity;

    private Long orderId;
    private String orderNumber;

    public NotificationResponse(
            Long id,
            String message,
            String notificationType,
            boolean read,
            LocalDateTime createdAt,
            Long orderItemId,
            String foodName,
            Integer quantity,
            Long orderId,
            String orderNumber) {

        this.id = id;
        this.message = message;
        this.notificationType = notificationType;
        this.read = read;
        this.createdAt = createdAt;
        this.orderItemId = orderItemId;
        this.foodName = foodName;
        this.quantity = quantity;
        this.orderId = orderId;
        this.orderNumber = orderNumber;
    }

    public Long getId() {
        return id;
    }

    public String getMessage() {
        return message;
    }

    public String getNotificationType() {
        return notificationType;
    }

    public boolean isRead() {
        return read;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public Long getOrderItemId() {
        return orderItemId;
    }

    public String getFoodName() {
        return foodName;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public Long getOrderId() {
        return orderId;
    }

    public String getOrderNumber() {
        return orderNumber;
    }
}