package pl.dcms.masipl.controller.dto;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import pl.dcms.masipl.domain.Car;
import pl.dcms.masipl.domain.CarCategory;
import pl.dcms.masipl.domain.CarImage;
import pl.dcms.masipl.repository.CarCategoryRepository;

@Component
@RequiredArgsConstructor
public class AdminCarMapper {

    private final CarCategoryRepository carCategoryRepository;

    // LISTA W ADMINIE
    public AdminCarDto toDto(Car car, long bookingsCount) {
        String categoryName = car.getCategory() != null
                ? car.getCategory().getName()
                : null;

        String mainImageUrl = null;
        if (car.getImages() != null && !car.getImages().isEmpty()) {
            mainImageUrl = car.getImages().stream()
                    .map(CarImage::getUrl)
                    .findFirst()
                    .orElse(null);
        }

        return new AdminCarDto(
                car.getId(),
                car.getName(),
                categoryName,
                car.getPricePerDay(),
                bookingsCount,
                mainImageUrl
        );
    }

    // SZCZEGÓŁY / EDYCJA
    public AdminCarDetailsDto toDetailsDto(Car c) {
        return AdminCarDetailsDto.builder()
                .id(c.getId())
                .name(c.getName())
                .category(c.getCategory() != null ? c.getCategory().getName() : null)
                .year(c.getYear())
                .seats(c.getSeats())
                .fuel(c.getFuel())
                .transmission(c.getTransmission())
                .description(c.getDescription())
                .pricePerDay(c.getPricePerDay())
                .build();
    }

    // UPDATE (edycja istniejącego auta)
    public void updateEntityFromDto(AdminCarDetailsDto dto, Car car) {
        car.setName(dto.name());
        car.setYear(dto.year());
        car.setSeats(dto.seats());
        car.setFuel(dto.fuel());
        car.setTransmission(dto.transmission());
        car.setDescription(dto.description());
        car.setPricePerDay(dto.pricePerDay());

        if (dto.category() != null && !dto.category().isBlank()) {
            CarCategory category = carCategoryRepository.findByName(dto.category())
                    .orElseThrow(() -> new IllegalArgumentException("Kategoria nie istnieje"));
            car.setCategory(category);
        } else {
            car.setCategory(null);
        }
    }

    // CREATE (nowe auto – BEZ ID)
    public void updateEntityFromCreateDto(AdminCarCreateDto dto, Car car) {
        car.setName(dto.name());
        car.setYear(dto.year());
        car.setSeats(dto.seats());
        car.setFuel(dto.fuel());
        car.setTransmission(dto.transmission());
        car.setDescription(dto.description());
        car.setPricePerDay(dto.pricePerDay());

        if (dto.category() != null && !dto.category().isBlank()) {
            CarCategory category = carCategoryRepository.findByName(dto.category())
                    .orElseThrow(() -> new IllegalArgumentException("Kategoria nie istnieje"));
            car.setCategory(category);
        } else {
            car.setCategory(null);
        }
    }
}
