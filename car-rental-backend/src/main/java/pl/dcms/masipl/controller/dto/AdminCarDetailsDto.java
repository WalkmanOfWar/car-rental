package pl.dcms.masipl.controller.dto;

import lombok.Builder;
import pl.dcms.masipl.domain.FuelType;
import pl.dcms.masipl.domain.TransmissionType;

import java.math.BigDecimal;


@Builder
public record AdminCarDetailsDto(
        Long id,
        String name,
        String category,
        Integer year,
        Integer seats,
        FuelType fuel,
        TransmissionType transmission,
        String description,
        BigDecimal pricePerDay
) {
}
