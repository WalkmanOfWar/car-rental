package pl.dcms.masipl.domain;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;

@Entity
@Table(name = "payment_method")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PaymentMethod {
    @Id
    @GeneratedValue
    private Long id;

    @ManyToOne(optional = false)
    private AppUser user;

    // tylko mockowane dane, żadnych pełnych numerów
    private String brand;      // "VISA", "Mastercard"
    private String last4;      // "4242"
    private Integer expMonth;  // 12
    private Integer expYear;   // 2026

    private boolean defaultMethod; // jedna domyślna

    // np. lokalny token / uuid, żeby udawać gateway
    private String gatewayToken;   // opcjonalne, możesz generować UUID

    // audit
    private Instant createdAt;
}