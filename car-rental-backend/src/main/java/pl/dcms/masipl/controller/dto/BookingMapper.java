package pl.dcms.masipl.controller.dto;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import pl.dcms.masipl.domain.Booking;
import pl.dcms.masipl.domain.Car;

@Component
@RequiredArgsConstructor
public class BookingMapper {

    public BookingDto toDto(Booking booking) {
        Car car = booking.getCar();

        String imageUrl = null;
        if (car.getImages() != null && !car.getImages().isEmpty()) {
            imageUrl = car.getImages().getFirst().getUrl();
        }

        return new BookingDto(
                booking.getId(),
                car.getName(),
                imageUrl,
                booking.getPickupDate(),
                booking.getReturnDate(),
                booking.getPickupLocation(),
                booking.getStatus(),
                booking.getTotalPrice(),
                booking.getPaymentStatus()
        );
    }
}
