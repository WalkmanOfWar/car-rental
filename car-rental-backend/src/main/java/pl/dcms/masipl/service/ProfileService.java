package pl.dcms.masipl.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pl.dcms.masipl.controller.dto.PaymentMethodDto;
import pl.dcms.masipl.controller.dto.ProfileDto;
import pl.dcms.masipl.controller.dto.ProfileMapper;
import pl.dcms.masipl.controller.dto.UpdateProfileRequestDto;
import pl.dcms.masipl.domain.AppUser;
import pl.dcms.masipl.domain.PaymentMethod;
import pl.dcms.masipl.repository.AppUserRepository;
import pl.dcms.masipl.repository.PaymentMethodRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProfileService {

    private final AppUserRepository userRepository;
    private final AuthService authService;
    private final ProfileMapper mapper;

    private AppUser currentUser() {
        return userRepository.findByEmail(authService.getCurrentUserEmail())
                .orElseThrow(() -> new IllegalStateException("User not found"));
    }

    @Transactional(readOnly = true)
    public ProfileDto getProfile() {
        return mapper.toDto(currentUser());
    }

    @Transactional
    public void updateProfile(UpdateProfileRequestDto dto) {
        AppUser user = currentUser();
        mapper.updateUser(user, dto);
        userRepository.save(user);
    }

}
