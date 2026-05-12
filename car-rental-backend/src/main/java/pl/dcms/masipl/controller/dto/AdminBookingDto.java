package pl.dcms.masipl.controller.dto;

import lombok.Builder;

import java.math.BigDecimal;
import java.time.LocalDate;

@Builder
public record AdminBookingDto(
        Long id,
        String userName,
        String carName,
        LocalDate pickupDate,
        LocalDate returnDate,
        BigDecimal totalPrice,
        String status
) {
}
