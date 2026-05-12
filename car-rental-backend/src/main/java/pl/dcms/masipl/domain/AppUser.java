package pl.dcms.masipl.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;

import java.time.Instant;

@Entity
@Table(name = "appuser", uniqueConstraints = @UniqueConstraint(columnNames = "email"))
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AppUser {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Size(min = 2, max = 30, message = "{error.size.name}")
    @Column(nullable = false)
    private String name;

    @NotBlank @Email
    @Size(min = 6, max = 50, message = "{error.size.username}")
    @Column(nullable = false)
    private String email;

    @NotBlank @Size(min = 9, max = 20, message = "{error.size.telephone}")
    private String telephone;

    // hasło nie wychodzi w odpowiedziach JSON
    @NotBlank @Size(min = 8, max = 64, message = "{error.size.password}")
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private String password;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;

    @Column(nullable = false)
    private boolean enabled = false;   // konto aktywne po kliknięciu w link

    @Column(name = "verification_token")
    private String verificationToken;

    @Column(name = "verification_expires_at")
    private Instant verificationExpiresAt;

    @Enumerated(EnumType.STRING)
    @Column(name = "status")
    private UserStatus status = UserStatus.ACTIVE;
}