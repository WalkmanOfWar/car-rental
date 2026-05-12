package pl.dcms.masipl.controller.dto;

public record UpdateProfileRequestDto(
        String firstName,
        String lastName,
        String telephone
) {}
