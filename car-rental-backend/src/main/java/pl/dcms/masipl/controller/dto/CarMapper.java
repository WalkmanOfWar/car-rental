package pl.dcms.masipl.controller.dto;

import org.springframework.stereotype.Component;
import pl.dcms.masipl.domain.Car;
import pl.dcms.masipl.domain.CarFeature;
import pl.dcms.masipl.domain.CarImage;

import java.util.Comparator;
import java.util.List;

@Component
public class CarMapper {

    public CarResponseDto toDto(Car car) {
        String mainImage = car.getImages().isEmpty()
                ? "/placeholder.svg"
                : car.getImages().stream().min(Comparator.comparingInt(CarImage::getPosition))
                .map(CarImage::getUrl)
                .orElse("/placeholder.svg");

        List<String> gallery = car.getImages().stream()
                .sorted(Comparator.comparingInt(CarImage::getPosition))
                .map(CarImage::getUrl)
                .toList();

        List<String> featureLabels = car.getFeatures().stream()
                .map(CarFeature::getLabel)
                .toList();

        return new CarResponseDto(
                car.getId(),
                car.getName(),
                car.getCategory() != null ? car.getCategory().getName() : null,
                car.getPricePerDay().intValue(),
                mainImage,
                car.getSeats(),
                car.getTransmission().name(), // albo zwykłe pole String
                car.getFuel().name(),
                car.getYear(),
                car.getDescription(),
                featureLabels,
                gallery
        );
    }
}
