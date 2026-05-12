package pl.dcms.masipl.controller.dto;

import pl.dcms.masipl.domain.UserStatus;

import java.math.BigDecimal;

public record AdminUserResponseDto(
        Long id,
        String name,
        String email,
        String phone,
        long bookings,
        BigDecimal totalSpent,
        UserStatus status,
        String role
) {}
