package pl.dcms.masipl.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import pl.dcms.masipl.controller.dto.LoginDto;
import pl.dcms.masipl.controller.dto.RegisterDto;
import pl.dcms.masipl.domain.AppUser;
import pl.dcms.masipl.domain.Role;
import pl.dcms.masipl.domain.UserStatus;
import pl.dcms.masipl.service.AppUserService;
import pl.dcms.masipl.service.CaptchaService;
import pl.dcms.masipl.service.JwtService;
import pl.dcms.masipl.service.RegistrationService;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationManager authManager;
    private final JwtService jwtService;
    private final AppUserService appUserService;
    private final RegistrationService registrationService;
    private final PasswordEncoder encoder;
    private final CaptchaService captchaService;


    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterDto dto) {

        // 1) CAPTCHA
        if (!captchaService.verify(dto.captchaToken())) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("message", "Niepoprawna weryfikacja CAPTCHA."));
        }

        // 2) Czy email już istnieje
        if (appUserService.existsByEmail(dto.email())) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("message", "Adres email jest już używany."));
        }

        // 3) Zbuduj użytkownika (enabled=false + rola USER)
        AppUser user = AppUser.builder()
                .name(dto.name())
                .email(dto.email())
                .telephone(dto.telephone())
                .password(encoder.encode(dto.password()))
                .role(Role.ROLE_USER)
                .status(UserStatus.ACTIVE)
                .build();

        // 4) RegistrationService: zapis, token weryfikacyjny, wysyłka maila
        registrationService.register(user);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(Map.of("message",
                        "Konto zostało utworzone. Sprawdź skrzynkę pocztową, aby je aktywować."));
    }

    @GetMapping("/verify")
    public ResponseEntity<?> verify(@RequestParam("token") String token) {
        boolean ok = registrationService.verify(token);

        if (!ok) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("message", "Nieprawidłowy lub wygasły token aktywacyjny."));
        }

        return ResponseEntity.ok(Map.of("message", "Konto zostało aktywowane. Możesz się zalogować."));
    }

    public record LoginResponse(String token, String tokenType) {}

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginDto req) {
        Authentication auth = authManager.authenticate(
                new UsernamePasswordAuthenticationToken(req.username(), req.password())
        );
        String token = jwtService.generateToken((UserDetails) auth.getPrincipal());
        return ResponseEntity.ok(new LoginResponse(token, "Bearer"));
    }
}
