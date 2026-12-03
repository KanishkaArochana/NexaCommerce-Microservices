package com.nexacommerce.notification_service.event;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record OrderPlacedEvent(
        Long orderId,
        Long userId,
        BigDecimal totalAmount,
        String status,
        LocalDateTime orderDate
) {
}
