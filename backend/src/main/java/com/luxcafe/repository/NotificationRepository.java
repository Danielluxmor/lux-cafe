package com.luxcafe.repository;

import com.luxcafe.entity.Notification;
import com.luxcafe.enums.UserRole;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationRepository
        extends JpaRepository<Notification, Long> {

    // GET ALL NOTIFICATIONS FOR A WAITER
    List<Notification> findByRecipient_EmailOrderByCreatedAtDesc(
            String email
    );

    // GET UNREAD NOTIFICATIONS FOR A WAITER
    List<Notification> findByRecipient_EmailAndReadFalseOrderByCreatedAtDesc(
            String email
    );

    // COUNT UNREAD NOTIFICATIONS
    long countByRecipient_EmailAndReadFalse(
            String email
    );

    // CHECK WHETHER A NOTIFICATION BELONGS TO A WAITER
    boolean existsByIdAndRecipient_Email(
            Long id,
            String email
    );

    // CHECK WHETHER NOTIFICATION ALREADY EXISTS
boolean existsByRecipient_IdAndOrderItem_IdAndNotificationType(
        Long recipientId,
        Long orderItemId,
        String notificationType
);
}