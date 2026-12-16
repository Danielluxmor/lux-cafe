package com.luxcafe.dto;

import com.luxcafe.entity.OrderItem;
import com.luxcafe.entity.RestaurantTable;
import com.luxcafe.enums.OrderItemStatus;

import java.math.BigDecimal;

public class OrderItemResponse {

    private Long itemId;

    private Long orderId;

    private String orderNumber;

    private String tableNumber;

    private String foodName;

    private Integer quantity;

    private BigDecimal price;

    private BigDecimal subtotal;

    private OrderItemStatus itemStatus;

    public OrderItemResponse(OrderItem item) {

        this.itemId = item.getId();

        this.orderId = item.getOrder().getId();

        this.orderNumber = item.getOrder().getOrderNumber();

        RestaurantTable table =
                item.getOrder().getRestaurantTable();

        this.tableNumber = table != null
                ? table.getTableNumber()
                : null;

        this.foodName = item.getFoodItem().getName();

        this.quantity = item.getQuantity();

        this.price = item.getPrice();

        this.subtotal = item.getSubtotal();

        this.itemStatus = item.getItemStatus();
    }

    public Long getItemId() {
        return itemId;
    }

    public Long getOrderId() {
        return orderId;
    }

    public String getOrderNumber() {
        return orderNumber;
    }

    public String getTableNumber() {
        return tableNumber;
    }

    public String getFoodName() {
        return foodName;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public BigDecimal getSubtotal() {
        return subtotal;
    }

    public OrderItemStatus getItemStatus() {
        return itemStatus;
    }
}