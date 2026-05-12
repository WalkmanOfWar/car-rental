package pl.dcms.masipl.controller.dto;

import java.math.BigDecimal;
import java.util.List;

public record CarResponseDto(
        Long id,
        String name,
        String category,
        int price,
        String image,
        int passengers,
        String transmission,
        String fuel,
        int year,
        String description,
        List<String> features,
        List<String> images
) {}

