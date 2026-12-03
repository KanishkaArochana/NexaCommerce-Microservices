package com.nexacommerce.notification_service.service;

import com.nexacommerce.notification_service.event.OrderPlacedEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class NotificationConsumerService {

    private static final Logger log = LoggerFactory.getLogger(NotificationConsumerService.class);

    @KafkaListener(topics = "order-placed-topic", groupId = "notification-group")
    public void handleOrderPlaced(OrderPlacedEvent event) {
        log.info("🔔 [NOTIFICATION SERVICE] Received OrderPlacedEvent from Kafka!");
        log.info("   Order ID      : {}", event.orderId());
        log.info("   User ID       : {}", event.userId());
        log.info("   Total Amount  : ${}", event.totalAmount());
        log.info("   Order Status  : {}", event.status());
        log.info("   Order Date    : {}", event.orderDate());
        log.info("📧 [EMAIL SENT] Simulated confirmation email sent to user #{}", event.userId());
        log.info("📱 [SMS SENT]   Simulated SMS notification sent for order #{}", event.orderId());
    }
}
