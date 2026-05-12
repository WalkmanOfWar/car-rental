package pl.dcms.masipl.controller;

import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import pl.dcms.masipl.controller.dto.BookingDto;
import pl.dcms.masipl.controller.dto.BookingMapper;
import pl.dcms.masipl.controller.dto.CreateBookingRequestDto;
import pl.dcms.masipl.domain.Booking;
import pl.dcms.masipl.service.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {
    private final BookingService bookingService;
    private final BookingMapper bookingMapper;
    private final AuthService authService;
    private final PdfServiceImpl pdfService;
    private final PaymentService paymentService;

    @PostMapping
    public ResponseEntity<?> createBooking(@RequestBody CreateBookingRequestDto dto) {
        String email = authService.getCurrentUserEmail();
        var booking = bookingService.createBooking(dto, email);
        return ResponseEntity.ok(
                Map.of(
                        "id", booking.getId(),
                        "message", "Rezerwacja utworzona."
                )
        );
    }

    @GetMapping("/my")
    public List<BookingDto> myBookings() {
        String email = authService.getCurrentUserEmail();
        return bookingService.getBookingsForUser(email)
                .stream()
                .map(bookingMapper::toDto)
                .toList();
    }

    @PostMapping("/{id}/cancel")
    public ResponseEntity<?> cancel(@PathVariable("id") Long id) {
        String email = authService.getCurrentUserEmail();
        bookingService.cancelBooking(id, email);
        return ResponseEntity.ok(Map.of("message", "Rezerwacja anulowana."));
    }

    @GetMapping("/history")
    public List<BookingDto> history() {
        String email = authService.getCurrentUserEmail();
        return bookingService.getBookingHistoryForUser(email)
                .stream()
                .map(bookingMapper::toDto)
                .toList();
    }
    @GetMapping("/{id}/invoice")
    @PreAuthorize("hasAnyRole('ROLE_USER','ROLE_ADMIN')")
    public void downloadInvoice(@PathVariable("id") Long id, HttpServletResponse response) {
        String email = authService.getCurrentUserEmail();
        Booking booking = bookingService.getBookingForInvoice(id, email);
        pdfService.generateInvoicePdf(booking, response);
    }
    @PostMapping("/{id}/pay")
    public ResponseEntity<?> pay(@PathVariable("id") Long id) {
        String email = authService.getCurrentUserEmail();
        paymentService.payForBooking(id, email);
        return ResponseEntity.ok(Map.of("message", "Rezerwacja została opłacona."));
    }
}
