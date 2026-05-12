package pl.dcms.masipl.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pl.dcms.masipl.domain.AppUser;
import pl.dcms.masipl.domain.PaymentMethod;

import java.util.List;
import java.util.Optional;

public interface PaymentMethodRepository extends JpaRepository<PaymentMethod, Long> {
    boolean existsByUserId(Long userId);

    List<PaymentMethod> findByUserOrderByCreatedAtDesc(AppUser user);
    Optional<PaymentMethod> findFirstByUserOrderByCreatedAtDesc(AppUser user);

}
