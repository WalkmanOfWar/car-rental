package pl.dcms.masipl.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pl.dcms.masipl.domain.Car;

public interface CarRepository extends JpaRepository<Car, Long> {
}
