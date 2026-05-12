package pl.dcms.masipl.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pl.dcms.masipl.controller.dto.AdminUserResponseDto;
import pl.dcms.masipl.domain.AppUser;
import pl.dcms.masipl.domain.UserStatus;
import pl.dcms.masipl.repository.AppUserRepository;
import pl.dcms.masipl.repository.BookingRepository;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminUserService {

    private final AppUserRepository appUserRepository;
    private final BookingRepository bookingRepository;

    @Transactional(readOnly = true)
    public List<AdminUserResponseDto> getAllUsers() {
        return appUserRepository.findAll().stream()
                .map(this::toDto)
                .toList();
    }

    @Transactional
    public void setBlocked(Long userId, boolean blocked) {
        AppUser user = appUserRepository.findById(userId)
                .orElseThrow(() -> new IllegalStateException("Użytkownik nie istnieje"));

        // Nie blokujemy siebie / innych adminów
        if(user.getRole().name().equals("ROLE_ADMIN")) {
            throw new IllegalStateException("Nie można zablokować administratora.");
        }

        user.setStatus(blocked ? UserStatus.BLOCKED : UserStatus.ACTIVE);
    }

    private AdminUserResponseDto toDto(AppUser user) {
        long bookings = bookingRepository.countByUser(user);
        BigDecimal totalSpent = bookingRepository.sumCompletedTotalPriceByUser(user);

        UserStatus status = user.getStatus();
        String role = user.getRole().name().toLowerCase(); // ROLE_ADMIN → "admin" (dostosuj do swojego enum'a)

        return new AdminUserResponseDto(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getTelephone(),
                bookings,
                totalSpent,
                status,
                role
        );
    }
}
