package pl.dcms.masipl.controller.dto;

public record ProfileDto(
        String firstName,
        String lastName,
        String email,
        String telephone
) {}
