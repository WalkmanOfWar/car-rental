package pl.dcms.masipl.controller.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import pl.dcms.masipl.domain.BookingStatus;
import pl.dcms.masipl.domain.PaymentStatus;

import java.math.BigDecimal;
import java.time.LocalDate;

public record BookingDto(
        Long id,
        String carName,
        String carImageUrl,
        @JsonFormat(pattern = "yyyy-MM-dd")
        LocalDate pickupDate,
        @JsonFormat(pattern = "yyyy-MM-dd")
        LocalDate returnDate,
        String pickupLocation,
        BookingStatus status,
        BigDecimal totalPrice,
        PaymentStatus paymentStatus
) {}