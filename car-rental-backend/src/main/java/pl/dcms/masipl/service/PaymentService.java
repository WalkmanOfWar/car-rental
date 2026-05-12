package pl.dcms.masipl.service;

import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pl.dcms.masipl.domain.*;
import pl.dcms.masipl.repository.BookingRepository;
import pl.dcms.masipl.repository.PaymentMethodRepository;
import pl.dcms.masipl.repository.PaymentRepository;

import java.time.Instant;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final BookingRepository bookingRepository;
    private final PaymentMethodRepository paymentMethodRepository;
    private final PaymentRepository paymentRepository;
    private final AppUserService appUserService;

    @Transactional
    public void payForBooking(Long bookingId, String userEmail) {

        AppUser user = appUserService.getAppUserByEmail(userEmail)
                .orElseThrow(() -> new IllegalArgumentException("Użytkownik nie istnieje"));

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new IllegalArgumentException("Rezerwacja nie istnieje"));

        if (!booking.getUser().getId().equals(user.getId())) {
            throw new AccessDeniedException("Nie możesz opłacić cudzej rezerwacji");
        }

        if (booking.getStatus() == BookingStatus.CANCELLED ||
                booking.getStatus() == BookingStatus.COMPLETED) {
            throw new IllegalStateException("Tej rezerwacji nie można już opłacić");
        }

        if (booking.getPaymentStatus() == PaymentStatus.PAID ||
                paymentRepository.existsByBookingAndStatus(booking, PaymentStatus.PAID)) {
            throw new IllegalStateException("Rezerwacja jest już opłacona");
        }

        PaymentMethod method = paymentMethodRepository
                .findFirstByUserOrderByCreatedAtDesc(user)
                .orElseThrow(() -> new IllegalStateException("Brak metody płatności"));

        Payment payment = Payment.builder()
                .booking(booking)
                .paymentMethod(method)
                .amount(booking.getTotalPrice())
                .currency("PLN")
                .status(PaymentStatus.PAID)
                .createdAt(Instant.now())
                .paidAt(Instant.now())
                .build();

        paymentRepository.save(payment);

        booking.setPaymentStatus(PaymentStatus.PAID);
    }
}
