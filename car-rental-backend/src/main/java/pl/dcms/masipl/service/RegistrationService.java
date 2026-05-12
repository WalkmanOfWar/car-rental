package pl.dcms.masipl.service;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import pl.dcms.masipl.domain.AppUser;
import pl.dcms.masipl.repository.AppUserRepository;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class RegistrationService {

    private final AppUserRepository userRepo;
    private final JavaMailSender mailSender;

    @Value("${app.frontend-url}")
    private String frontendUrl;

    public void register(AppUser user) {
        String token = UUID.randomUUID().toString();
        user.setEnabled(false);
        user.setVerificationToken(token);
        user.setVerificationExpiresAt(Instant.now().plus(24, ChronoUnit.HOURS));
        userRepo.save(user);

        sendVerificationEmail(user);
    }

    public void sendVerificationEmail(AppUser user) {
        String link = frontendUrl + "/verify?token=" + user.getVerificationToken();

        SimpleMailMessage msg = new SimpleMailMessage();
        msg.setTo(user.getEmail());
        msg.setSubject("Aktywacja konta CarRent");
        msg.setText("""
                Cześć %s!

                Dziękujemy za rejestrację w CarRent.
                Aby aktywować swoje konto, kliknij w link:

                %s

                Link jest ważny 24 godziny.

                Pozdrawiamy,
                Zespół CarRent
                """.formatted(user.getName(), link));

        mailSender.send(msg);
    }

    public boolean verify(String token) {
        return userRepo.findByVerificationToken(token)
                .filter(u -> u.getVerificationExpiresAt().isAfter(Instant.now()))
                .map(u -> {
                    u.setEnabled(true);
                    u.setVerificationToken(null);
                    u.setVerificationExpiresAt(null);
                    userRepo.save(u);
                    return true;
                })
                .orElse(false);
    }
}
