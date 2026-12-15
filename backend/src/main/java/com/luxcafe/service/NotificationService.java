package com.luxcafe.service;

import com.luxcafe.dto.NotificationResponse;
import com.luxcafe.entity.Notification;
import com.luxcafe.entity.OrderItem;
import com.luxcafe.entity.StaffUser;

import com.luxcafe.enums.UserRole;
import com.luxcafe.exception.ResourceNotFoundException;

import com.luxcafe.repository.NotificationRepository;
import com.luxcafe.repository.StaffUserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class NotificationService {

    private static final String FOOD_READY = "FOOD_READY";

    private final NotificationRepository notificationRepository;
    private final StaffUserRepository staffUserRepository;

    public NotificationService(
            NotificationRepository notificationRepository,
            StaffUserRepository staffUserRepository) {

        this.notificationRepository = notificationRepository;
        this.staffUserRepository = staffUserRepository;
    }

    // CREATE NOTIFICATIONS FOR ALL ACTIVE WAITERS
    @Transactional
    public void createFoodReadyNotifications(OrderItem item) {

        List<StaffUser> waiters = staffUserRepository.findAll()
                .stream()
                .filter(StaffUser::isActive)
                .filter(user -> user.getRole() == UserRole.WAITER)
                .toList();

        String foodName = item.getFoodItem().getName();
        String orderNumber = item.getOrder().getOrderNumber();

        String message = foodName
                + " is ready to serve. Order: "
                + orderNumber;

        for (StaffUser waiter : waiters) {

            // CHECK WHETHER NOTIFICATION ALREADY EXISTS
            boolean alreadyExists =
                    notificationRepository
                            .existsByRecipient_IdAndOrderItem_IdAndNotificationType(
                                    waiter.getId(),
                                    item.getId(),
                                    FOOD_READY
                            );

            // SKIP DUPLICATE NOTIFICATIONS
            if (alreadyExists) {
                continue;
            }

            // CREATE NEW NOTIFICATION
            Notification notification = new Notification();

            notification.setRecipient(waiter);
            notification.setOrderItem(item);
            notification.setMessage(message);
            notification.setNotificationType(FOOD_READY);
            notification.setRead(false);

            notificationRepository.save(notification);
        }
    }

    // CONVERT NOTIFICATION ENTITY INTO DTO
    private NotificationResponse convertToResponse(
            Notification notification) {

        OrderItem item = notification.getOrderItem();

        return new NotificationResponse(
                notification.getId(),
                notification.getMessage(),
                notification.getNotificationType(),
                notification.isRead(),
                notification.getCreatedAt(),
                item.getId(),
                item.getFoodItem().getName(),
                item.getQuantity(),
                item.getOrder().getId(),
                item.getOrder().getOrderNumber()
        );
    }

    // GET ALL NOTIFICATIONS FOR LOGGED-IN WAITER
    @Transactional(readOnly = true)
    public List<NotificationResponse> getMyNotifications(String email) {

        return notificationRepository
                .findByRecipient_EmailOrderByCreatedAtDesc(email)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // GET UNREAD NOTIFICATIONS
    @Transactional(readOnly = true)
    public List<NotificationResponse> getUnreadNotifications(String email) {

        return notificationRepository
                .findByRecipient_EmailAndReadFalseOrderByCreatedAtDesc(
                        email
                )
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // COUNT UNREAD NOTIFICATIONS
    @Transactional(readOnly = true)
    public long getUnreadCount(String email) {

        return notificationRepository
                .countByRecipient_EmailAndReadFalse(email);
    }

    // MARK NOTIFICATION AS READ
    @Transactional
    public NotificationResponse markAsRead(Long id, String email) {

        Notification notification = notificationRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Notification not found: " + id
                        )
                );

        // VERIFY NOTIFICATION OWNERSHIP
        if (!notification.getRecipient().getEmail().equals(email)) {

            throw new IllegalArgumentException(
                    "You cannot access another waiter's notification"
            );
        }

        notification.setRead(true);

        Notification updatedNotification =
                notificationRepository.save(notification);

        return convertToResponse(updatedNotification);
    }
}