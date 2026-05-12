package pl.dcms.masipl.controller.dto;

import org.springframework.stereotype.Component;
import pl.dcms.masipl.domain.PaymentMethod;

@Component
public class PaymentMethodMapper {

    public PaymentMethodDto toDto(PaymentMethod pm) {
        if (pm == null) {
            return null;
        }

        return PaymentMethodDto.builder()
                .id(pm.getId())
                .brand(pm.getBrand())
                .last4(pm.getLast4())
                .expiryMonth(pm.getExpMonth())
                .expiryYear(pm.getExpYear())
                .defaultMethod(pm.isDefaultMethod())
                .build();
    }
}
