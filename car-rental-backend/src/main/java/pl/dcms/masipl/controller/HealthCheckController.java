package pl.dcms.masipl.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.text.DateFormat;
import java.util.Date;
import java.util.Locale;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class HealthCheckController {
    @GetMapping("/health")
    public String healthCheck(Locale locale) {
        Date date = new Date();
        DateFormat dateFormat = DateFormat.getDateTimeInstance(
                DateFormat.DEFAULT, DateFormat.DEFAULT, locale);
        String formattedDate = dateFormat.format(date);

        return "OK\nServer time: " + formattedDate;
    }
}
