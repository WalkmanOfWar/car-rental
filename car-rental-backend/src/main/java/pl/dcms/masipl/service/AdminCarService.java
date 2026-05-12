package pl.dcms.masipl.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pl.dcms.masipl.controller.dto.AdminCarDto;
import pl.dcms.masipl.controller.dto.AdminCarMapper;
import pl.dcms.masipl.domain.Car;
import pl.dcms.masipl.repository.BookingRepository;
import pl.dcms.masipl.repository.CarRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AdminCarService {

    private final CarRepository carRepository;
    private final BookingRepository bookingRepository;
    private final AdminCarMapper adminCarMapper;

    public List<AdminCarDto> getAllCars() {
        List<Car> cars = carRepository.findAll();

        return cars.stream()
                .map(car -> {
                    long bookingsCount = bookingRepository.countByCarId(car.getId());
                    return adminCarMapper.toDto(car, bookingsCount);
                })
                .toList();
    }

    @Transactional
    public void deleteCar(Long id) {
        Car car = carRepository.findById(id)
                .orElseThrow(() -> new IllegalStateException("Samochód nie istnieje"));

        boolean hasBookings = bookingRepository.existsByCarId(id);
        if (hasBookings) {
            throw new IllegalStateException("Nie można usunąć auta z istniejącymi rezerwacjami");
        }

        carRepository.delete(car);
    }
}
