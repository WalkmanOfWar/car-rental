// pl/dcms/masipl/controller/AdminCarController.java
package pl.dcms.masipl.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import pl.dcms.masipl.controller.dto.AdminCarCreateDto;
import pl.dcms.masipl.controller.dto.AdminCarDetailsDto;
import pl.dcms.masipl.controller.dto.AdminCarDto;
import pl.dcms.masipl.controller.dto.AdminCarMapper;
import pl.dcms.masipl.domain.Car;
import pl.dcms.masipl.repository.CarRepository;
import pl.dcms.masipl.service.AdminCarService;

import java.util.List;

@RestController
@RequestMapping("/api/admin/cars")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ROLE_ADMIN')")

public class AdminCarController {

    private final AdminCarService adminCarService;
    private final CarRepository carRepository;
    private final AdminCarMapper adminCarMapper;

    @GetMapping
    public List<AdminCarDto> getCars() {
        return adminCarService.getAllCars();
    }
    @GetMapping("/{id}")
    public AdminCarDetailsDto getCarById(@PathVariable("id") Long id) {
        Car car = carRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Samochód nie istnieje"));
        return adminCarMapper.toDetailsDto(car);
    }
    @PutMapping("/{id}")
    public void updateCar(@PathVariable("id") Long id,
                          @RequestBody AdminCarDetailsDto dto) {
        Car car = carRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Samochód nie istnieje"));

        adminCarMapper.updateEntityFromDto(dto, car);

        carRepository.save(car);
    }
    @PostMapping
    public AdminCarDetailsDto createCar(@RequestBody AdminCarCreateDto dto) {
        Car car = new Car();              // id = null
        adminCarMapper.updateEntityFromCreateDto(dto, car);
        Car saved = carRepository.save(car);
        return adminCarMapper.toDetailsDto(saved);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCar(@PathVariable("id") Long id) {
        adminCarService.deleteCar(id);
        return ResponseEntity.noContent().build();
    }
}
