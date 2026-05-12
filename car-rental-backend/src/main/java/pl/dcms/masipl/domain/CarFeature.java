package pl.dcms.masipl.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "car_feature")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CarFeature {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String code;   // GPS, HEATED_SEATS

    private String label;  // tekst do wyświetlania

    @ManyToMany(mappedBy = "features", fetch =  FetchType.EAGER)
    @JsonIgnore
    private Set<Car> cars = new HashSet<>();
}

