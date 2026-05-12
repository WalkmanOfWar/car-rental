package pl.dcms.masipl.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import pl.dcms.masipl.controller.dto.AdminBookingDto;
import pl.dcms.masipl.service.AdminBookingService;

import java.util.List;

@RestController
@RequestMapping("/api/admin/bookings")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ROLE_ADMIN')")
public class AdminBookingController {

    private final AdminBookingService adminBookingService;

    @GetMapping
    public List<AdminBookingDto> getAllBookings() {
        return adminBookingService.getAllBookings();
    }

    @PatchMapping("/{id}/complete")
    public AdminBookingDto markCompleted(@PathVariable("id") Long id) {
        return adminBookingService.markCompleted(id);
    }

    @PatchMapping("/{id}/cancel")
    public AdminBookingDto cancel(@PathVariable("id") Long id) {
        return adminBookingService.cancel(id);
    }
}
