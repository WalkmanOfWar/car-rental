package pl.dcms.masipl.validator;

import org.apache.commons.validator.routines.EmailValidator;
import org.springframework.util.StringUtils;
import org.springframework.validation.Errors;
import org.springframework.validation.ValidationUtils;
import org.springframework.validation.Validator;
import pl.dcms.masipl.domain.AppUser;

public class AppUserValidator implements Validator {
    private EmailValidator emailValidator = EmailValidator.getInstance();
    @Override
    public boolean supports(Class<?> clazz) {
        return AppUser.class.isAssignableFrom(clazz);
    }

    @Override
    public void validate(Object target, Errors errors) {
        ValidationUtils.rejectIfEmpty(errors,"name", "error.field.required", "Name is required.");
        ValidationUtils.rejectIfEmpty(errors,"username", "error.field.required", "Email is required.");
        ValidationUtils.rejectIfEmpty(errors,"telephone", "error.field.required", "Telephone is required.");
        ValidationUtils.rejectIfEmpty(errors,"password", "error.field.required", "Password is required.");

        if(errors.getErrorCount() == 0) {
            if(StringUtils.hasText(((AppUser) target).getEmail()) && !emailValidator.isValid(((AppUser) target).getEmail())) {
                errors.rejectValue("username", "error.username.invalid", "Email is invalid.");
            }
        }
    }
}
