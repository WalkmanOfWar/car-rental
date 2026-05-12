package pl.dcms.masipl.service;

import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pl.dcms.masipl.domain.Booking;
import pl.dcms.masipl.domain.BookingStatus;
import pl.dcms.masipl.domain.PaymentStatus;
import pl.dcms.masipl.repository.BookingRepository;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BookingCleanupService {

    private final BookingRepository bookingRepository;

    @Scheduled(cron = "0 */5 * * * *")
    @Transactional
    public void cancelUnpaidBookings() {
        LocalDate today = LocalDate.now();

        List<Booking> toCancel = bookingRepository
//                .findByStatusAndPaymentStatusAndPickupDateBefore(
//                        BookingStatus.UPCOMING,
//                        PaymentStatus.PENDING,
//                        today
//                );
                .findByStatusAndPaymentStatus(
                        BookingStatus.UPCOMING,
                        PaymentStatus.PENDING
                );

        toCancel.forEach(b -> b.setStatus(BookingStatus.CANCELLED));
    }
}
