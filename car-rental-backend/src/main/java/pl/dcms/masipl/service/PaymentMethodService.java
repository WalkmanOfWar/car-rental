package pl.dcms.masipl.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pl.dcms.masipl.controller.dto.PaymentMethodDto;
import pl.dcms.masipl.controller.dto.PaymentMethodMapper;
import pl.dcms.masipl.domain.AppUser;
import pl.dcms.masipl.domain.PaymentMethod;
import pl.dcms.masipl.repository.AppUserRepository;
import pl.dcms.masipl.repository.PaymentMethodRepository;

import java.time.Instant;
import java.time.YearMonth;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PaymentMethodService {

    private final PaymentMethodRepository paymentMethodRepository;
    private final AppUserRepository appUserRepository;
    private final AuthService authService;
    private final PaymentMethodMapper paymentMethodMapper;

    private AppUser currentUser() {
        return appUserRepository.findByEmail(authService.getCurrentUserEmail())
                .orElseThrow(() -> new IllegalStateException("User not found"));
    }

    @Transactional(readOnly = true)
    public List<PaymentMethodDto> getPaymentMethods() {
        AppUser user = currentUser();
        return paymentMethodRepository.findByUserOrderByCreatedAtDesc(user)
                .stream()
                .map(paymentMethodMapper::toDto)   // było profileMapper
                .toList();
    }

    // mock: dodajemy kartę 4242
    @Transactional
    public void addMockPaymentMethod() {
        AppUser user = currentUser();

        YearMonth ym = YearMonth.now().plusYears(2);

        PaymentMethod pm = PaymentMethod.builder()
                .user(user)
                .brand("VISA")
                .last4("4242")
                .expMonth(ym.getMonthValue())   // w encji masz expMonth, nie expiryMonth
                .expYear(ym.getYear())         // i expYear
                .defaultMethod(true)
                .gatewayToken(UUID.randomUUID().toString())
                .createdAt(Instant.now())
                .build();

        paymentMethodRepository.save(pm);
    }

    @Transactional
    public void deletePaymentMethod(Long id) {
        AppUser user = currentUser();  // było getCurrentUser()

        PaymentMethod pm = paymentMethodRepository.findById(id)
                .orElseThrow(() -> new IllegalStateException("Metoda płatności nie istnieje"));

        if (!pm.getUser().getId().equals(user.getId())) {
            throw new IllegalStateException("Nie możesz usuwać cudzych metod płatności");
        }

        paymentMethodRepository.delete(pm);
    }
}

