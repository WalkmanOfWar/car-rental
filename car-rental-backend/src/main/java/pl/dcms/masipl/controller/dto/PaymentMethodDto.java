package pl.dcms.masipl.controller.dto;

import lombok.Builder;
import lombok.Data;

@Builder
public record PaymentMethodDto(
        Long id,
        String brand,
        String last4,
        Integer expiryMonth,
        Integer expiryYear,
        boolean defaultMethod
) {}
