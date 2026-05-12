package pl.dcms.masipl.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pl.dcms.masipl.controller.dto.AdminBookingDto;
import pl.dcms.masipl.domain.Booking;
import pl.dcms.masipl.domain.BookingStatus;
import pl.dcms.masipl.repository.BookingRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminBookingService {

    private final BookingRepository bookingRepository;

    @Transactional(readOnly = true)
    public List<AdminBookingDto> getAllBookings() {
        return bookingRepository.findAllWithUserAndCar()
                .stream()
                .map(this::toDto)
                .toList();
    }

    @Transactional
    public AdminBookingDto markCompleted(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new IllegalStateException("Rezerwacja nie istnieje"));

        if (booking.getStatus() == BookingStatus.CANCELLED) {
            throw new IllegalStateException("Nie można zakończyć anulowanej rezerwacji");
        }

        booking.setStatus(BookingStatus.COMPLETED);

        return toDto(booking);
    }

    @Transactional
    public AdminBookingDto cancel(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new IllegalStateException("Rezerwacja nie istnieje"));

        if (booking.getStatus() == BookingStatus.COMPLETED) {
            throw new IllegalStateException("Nie można anulować zakończonej rezerwacji");
        }

        booking.setStatus(BookingStatus.CANCELLED);
        return toDto(booking);
    }

    private AdminBookingDto toDto(Booking b) {
        return AdminBookingDto.builder()
                .id(b.getId())
                .userName(b.getUser().getName())       // AppUser.name
                .carName(b.getCar().getName())         // Car.name
                .pickupDate(b.getPickupDate())
                .returnDate(b.getReturnDate())
                .totalPrice(b.getTotalPrice())
                .status(b.getStatus().name())
                .build();
    }
}
