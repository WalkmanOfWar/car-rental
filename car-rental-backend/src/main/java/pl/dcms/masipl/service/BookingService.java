package pl.dcms.masipl.service;

import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pl.dcms.masipl.controller.dto.CreateBookingRequestDto;
import pl.dcms.masipl.domain.*;
import pl.dcms.masipl.repository.AppUserRepository;
import pl.dcms.masipl.repository.BookingRepository;
import pl.dcms.masipl.repository.CarRepository;
import pl.dcms.masipl.repository.PaymentMethodRepository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final CarRepository carRepository;
    private final AppUserRepository appUserRepository;
    private final PaymentMethodRepository paymentMethodRepository;

    @Transactional
    public Booking createBooking(CreateBookingRequestDto dto, String userEmail) {
        AppUser user = appUserRepository.findByEmail(userEmail)
                .orElseThrow(() -> new IllegalStateException("Użytkownik nie istnieje"));

        // 1) user musi mieć jakąkolwiek metodę płatności
        if (!paymentMethodRepository.existsByUserId(user.getId())) {
            throw new IllegalStateException("Dodaj metodę płatności, aby zarezerwować samochód.");
        }

        Car car = carRepository.findById(dto.carId())
                .orElseThrow(() -> new IllegalArgumentException("Samochód nie istnieje."));

        LocalDate pickup = dto.pickupDate();
        LocalDate ret = dto.returnDate();

        if (!ret.isAfter(pickup)) {
            throw new IllegalArgumentException("Data zwrotu musi być późniejsza niż data odbioru.");
        }

        // 2) brak nakładającej się rezerwacji dla tego auta
        boolean overlap = bookingRepository.existsOverlappingBooking(car, pickup, ret);
        if (overlap) {
            throw new IllegalStateException("Samochód jest już zarezerwowany w tym terminie.");
        }

        long days = ChronoUnit.DAYS.between(pickup, ret);
        BigDecimal total = car.getPricePerDay().multiply(BigDecimal.valueOf(days));

        Booking booking = new Booking();
        booking.setUser(user);
        booking.setCar(car);
        booking.setPickupDate(pickup);
        booking.setReturnDate(ret);
        // Ustawiamy status w zaleznosci jaka jest data dzisiaj
        if(pickup.isAfter(LocalDate.now())){
            booking.setStatus(BookingStatus.UPCOMING);
        } else if (pickup.isEqual(LocalDate.now())) {
            booking.setStatus(BookingStatus.ACTIVE);
        } else {
            throw new IllegalArgumentException("Data odbioru nie może być w przeszłości.");
        }
        booking.setPaymentStatus(PaymentStatus.PENDING);
        booking.setTotalPrice(total);
        booking.setPickupLocation("Domyślna lokalizacja");

        return bookingRepository.save(booking);
    }

    @Transactional(readOnly = true)
    public List<Booking> getBookingsForUser(String email) {
        AppUser user = appUserRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalStateException("Użytkownik nie istnieje"));
        return bookingRepository.findByUserOrderByPickupDateDesc(user);
    }

    @Transactional
    public void cancelBooking(Long id, String email) {
        AppUser user = appUserRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalStateException("Użytkownik nie istnieje"));

        Booking booking = bookingRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new IllegalArgumentException("Rezerwacja nie istnieje."));

        if (booking.getStatus() == BookingStatus.CANCELLED ||
                booking.getStatus() == BookingStatus.COMPLETED) {
            throw new IllegalStateException("Tej rezerwacji nie można anulować.");
        }

        if (!booking.getPickupDate().isAfter(LocalDate.now())) {
            // nie pozwalamy anulować rezerwacji, która już się zaczęła / skończyła
            throw new IllegalStateException("Nie można anulować aktywnej lub przeszłej rezerwacji.");
        }

        booking.setStatus(BookingStatus.CANCELLED);
        bookingRepository.save(booking);
    }

    @Transactional(readOnly = true)
    public List<Booking> getBookingHistoryForUser(String email) {
        AppUser user = appUserRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalStateException("Użytkownik nie istnieje"));

        return bookingRepository.findByUserOrderByPickupDateDesc(user)
                .stream()
                .filter(b ->
                        b.getStatus() == BookingStatus.COMPLETED ||
                                b.getStatus() == BookingStatus.CANCELLED
                )
                .toList();
    }

    @Transactional(readOnly = true)
    public Booking getBookingForInvoice(Long id, String email) {
        Booking booking = bookingRepository.findByIdWithUser(id)
                .orElseThrow(() -> new IllegalArgumentException("Rezerwacja nie istnieje"));

        AppUser user = appUserRepository.findByEmail(email)
                .orElseThrow(() -> new AccessDeniedException("Brak dostępu"));

        if (user.getRole() != Role.ROLE_ADMIN && !booking.getUser().getId().equals(user.getId())) {
            throw new AccessDeniedException("Brak dostępu do tej rezerwacji");
        }

        return booking;
    }
}
