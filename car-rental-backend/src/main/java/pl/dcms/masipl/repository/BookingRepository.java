package pl.dcms.masipl.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import pl.dcms.masipl.domain.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByUserOrderByPickupDateDesc(AppUser user);

    Optional<Booking> findByIdAndUser(Long id, AppUser user);

    @Query("""
        select case when count(b) > 0 then true else false end
        from Booking b
        where b.car = :car
          and b.status in (pl.dcms.masipl.domain.BookingStatus.UPCOMING,
                           pl.dcms.masipl.domain.BookingStatus.ACTIVE)
          and (b.pickupDate <= :returnDate and b.returnDate >= :pickupDate)
        """)
    boolean existsOverlappingBooking(@Param("car") Car car,
                                     @Param("pickupDate") LocalDate pickupDate,
                                     @Param("returnDate") LocalDate returnDate);

    long countByUser(AppUser user);

    @Query("""
        select coalesce(sum(b.totalPrice), 0)
        from Booking b
        where b.user = :user
          and b.status = pl.dcms.masipl.domain.BookingStatus.COMPLETED
        """)
    BigDecimal sumCompletedTotalPriceByUser(@Param("user") AppUser user);

    @Query("""
        select b
        from Booking b
        join fetch b.user u
        join fetch b.car c
        order by b.pickupDate desc
    """)
    List<Booking> findAllWithUserAndCar();

    long countByCarId(Long carId);

    boolean existsByCarId(Long carId);

    @Query("""
           select b
           from Booking b
           join fetch b.user u
           where b.id = :id
           """)
    Optional<Booking> findByIdWithUser(@Param("id") Long id);
    List<Booking> findByStatusAndPaymentStatusAndPickupDateBefore(
            BookingStatus status,
            PaymentStatus paymentStatus,
            LocalDate pickupDateBefore
    );

    List<Booking> findByStatusAndPaymentStatus(BookingStatus bookingStatus, PaymentStatus paymentStatus);
}
