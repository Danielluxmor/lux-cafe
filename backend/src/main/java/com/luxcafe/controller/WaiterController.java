package com.luxcafe.controller;

import com.luxcafe.dto.NotificationResponse;
import com.luxcafe.entity.OrderItem;
import com.luxcafe.service.WaiterService;
import com.luxcafe.service.NotificationService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/waiter")
public class WaiterController {

    private final WaiterService waiterService;
    private final NotificationService notificationService;

    public WaiterController(
            WaiterService waiterService,
            NotificationService notificationService) {

        this.waiterService = waiterService;
        this.notificationService = notificationService;
    }

    // GET ALL READY ITEMS
    @GetMapping("/ready")
    public ResponseEntity<List<OrderItem>> getReadyItems() {

        return ResponseEntity.ok(
                waiterService.getReadyItems()
        );
    }

    // GET ALL SERVED ITEMS
    @GetMapping("/served")
    public ResponseEntity<List<OrderItem>> getServedItems() {

        return ResponseEntity.ok(
                waiterService.getServedItems()
        );
    }

    // MARK FOOD ITEM AS SERVED
    @PatchMapping("/items/{itemId}/served")
    public ResponseEntity<OrderItem> markServed(
            @PathVariable Long itemId) {

        return ResponseEntity.ok(
                waiterService.markServed(itemId)
        );
    }

    // GET ALL NOTIFICATIONS FOR LOGGED-IN WAITER
    @GetMapping("/notifications")
    public ResponseEntity<List<NotificationResponse>> getMyNotifications(
            @AuthenticationPrincipal UserDetails userDetails) {

        return ResponseEntity.ok(
                notificationService.getMyNotifications(
                        userDetails.getUsername()
                )
        );
    }

    // GET UNREAD NOTIFICATIONS
    @GetMapping("/notifications/unread")
    public ResponseEntity<List<NotificationResponse>> getUnreadNotifications(
            @AuthenticationPrincipal UserDetails userDetails) {

        return ResponseEntity.ok(
                notificationService.getUnreadNotifications(
                        userDetails.getUsername()
                )
        );
    }

    // GET UNREAD NOTIFICATION COUNT
    @GetMapping("/notifications/unread/count")
    public ResponseEntity<Map<String, Long>> getUnreadCount(
            @AuthenticationPrincipal UserDetails userDetails) {

        long count = notificationService.getUnreadCount(
                userDetails.getUsername()
        );

        return ResponseEntity.ok(
                Map.of("unreadCount", count)
        );
    }

    // MARK NOTIFICATION AS READ
    @PatchMapping("/notifications/{id}/read")
    public ResponseEntity<NotificationResponse> markNotificationAsRead(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {

        return ResponseEntity.ok(
                notificationService.markAsRead(
                        id,
                        userDetails.getUsername()
                )
        );
    }
}