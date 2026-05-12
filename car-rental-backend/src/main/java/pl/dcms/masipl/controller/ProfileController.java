package pl.dcms.masipl.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import pl.dcms.masipl.controller.dto.PaymentMethodDto;
import pl.dcms.masipl.controller.dto.ProfileDto;
import pl.dcms.masipl.controller.dto.UpdateProfileRequestDto;
import pl.dcms.masipl.service.PaymentMethodService;
import pl.dcms.masipl.service.ProfileService;

import java.util.List;

@RestController
@RequestMapping("/api/profile")
@RequiredArgsConstructor
public class ProfileController {

    private final ProfileService profileService;
    private final PaymentMethodService paymentMethodService;
    @GetMapping
    public ResponseEntity<ProfileDto> getProfile() {
        return ResponseEntity.ok(profileService.getProfile());
    }

    @PutMapping
    public ResponseEntity<Void> update(@RequestBody UpdateProfileRequestDto dto) {
        profileService.updateProfile(dto);
        return ResponseEntity.noContent().build();
    }
    @GetMapping("/payment-methods")
    public ResponseEntity<List<PaymentMethodDto>> getPaymentMethods() {
        return ResponseEntity.ok(paymentMethodService.getPaymentMethods());
    }
    @PostMapping("/payment-methods")
    public ResponseEntity<Void> addMockPaymentMethod() {
        paymentMethodService.addMockPaymentMethod();
        return ResponseEntity.noContent().build();
    }
}
