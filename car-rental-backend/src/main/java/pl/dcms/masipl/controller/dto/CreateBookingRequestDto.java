package pl.dcms.masipl.controller.dto;

import com.fasterxml.jackson.annotation.JsonFormat;

import java.time.LocalDate;

public record CreateBookingRequestDto(
        Long carId,
        @JsonFormat(pattern = "yyyy-MM-dd")
        LocalDate pickupDate,
        @JsonFormat(pattern = "yyyy-MM-dd")
        LocalDate returnDate
) {}