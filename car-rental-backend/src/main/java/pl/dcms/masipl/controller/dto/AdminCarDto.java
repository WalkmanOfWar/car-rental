package pl.dcms.masipl.controller.dto;

import java.math.BigDecimal;

public record AdminCarDto(
        Long id,
        String name,
        String category,
        BigDecimal pricePerDay,
        long bookingsCount,
        String mainImageUrl
) {}
