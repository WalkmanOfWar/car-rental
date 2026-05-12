package pl.dcms.masipl.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pl.dcms.masipl.domain.CarCategory;

import java.util.Optional;

public interface CarCategoryRepository extends JpaRepository<CarCategory,Long> {
    Optional<CarCategory> findByName(String name);
}
