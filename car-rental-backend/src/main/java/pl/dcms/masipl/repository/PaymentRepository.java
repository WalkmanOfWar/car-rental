package pl.dcms.masipl.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pl.dcms.masipl.domain.Booking;
import pl.dcms.masipl.domain.Payment;
import pl.dcms.masipl.domain.PaymentStatus;

import java.util.Optional;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
    Optional<Payment> findFirstByBookingAndStatusOrderByPaidAtDesc(Booking booking, PaymentStatus paymentStatus);
    boolean existsByBookingAndStatus(Booking booking, PaymentStatus status);

}
