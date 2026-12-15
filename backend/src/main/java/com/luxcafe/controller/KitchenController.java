package com.luxcafe.controller;

import com.luxcafe.entity.OrderItem;
import com.luxcafe.service.KitchenService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/kitchen")
public class KitchenController {

    private final KitchenService kitchenService;

    public KitchenController(KitchenService kitchenService) {
        this.kitchenService = kitchenService;
    }

    // GET ALL PENDING ITEMS
    @GetMapping("/pending")
    public ResponseEntity<List<OrderItem>> getPendingItems() {

        return ResponseEntity.ok(
                kitchenService.getPendingItems()
        );
    }

    // GET ALL PREPARING ITEMS
    @GetMapping("/preparing")
    public ResponseEntity<List<OrderItem>> getPreparingItems() {

        return ResponseEntity.ok(
                kitchenService.getPreparingItems()
        );
    }

    // START FOOD PREPARATION
    @PatchMapping("/items/{itemId}/start")
    public ResponseEntity<OrderItem> startPreparing(
            @PathVariable Long itemId) {

        return ResponseEntity.ok(
                kitchenService.startPreparing(itemId)
        );
    }

    // MARK FOOD ITEM AS READY
    @PatchMapping("/items/{itemId}/ready")
    public ResponseEntity<OrderItem> markReady(
            @PathVariable Long itemId) {

        return ResponseEntity.ok(
                kitchenService.markReady(itemId)
        );
    }
}