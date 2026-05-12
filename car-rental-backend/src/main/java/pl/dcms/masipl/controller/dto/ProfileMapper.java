package pl.dcms.masipl.controller.dto;

import org.springframework.stereotype.Component;
import pl.dcms.masipl.domain.AppUser;

@Component
public class ProfileMapper {

    public ProfileDto toDto(AppUser user) {
        String[] parts = user.getName().split(" ", 2);
        String first = parts.length > 0 ? parts[0] : "";
        String last = parts.length > 1 ? parts[1] : "";

        return new ProfileDto(
                first,
                last,
                user.getEmail(),
                user.getTelephone()
        );
    }

    public void updateUser(AppUser user, UpdateProfileRequestDto dto) {
        user.setName(dto.firstName() + " " + dto.lastName());
        user.setTelephone(dto.telephone());
    }
}
