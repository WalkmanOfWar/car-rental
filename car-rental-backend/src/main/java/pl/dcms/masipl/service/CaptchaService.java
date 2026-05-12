package pl.dcms.masipl.service;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.PropertySource;
import org.springframework.core.env.Environment;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;
import java.util.Objects;

@Service
public class CaptchaService {
    private final RestTemplate restTemplate = new RestTemplate();

    public boolean verify(String token) {
        if (token == null || token.isBlank()) {
            return false;
        }

        String url = "https://www.google.com/recaptcha/api/siteverify"
                + "?secret={secret}&response={response}";

        RecaptchaResponse resp = restTemplate.postForObject(
                url,
                null,
                RecaptchaResponse.class,
                "",
                token
        );

        return resp != null && resp.success();
    }

    public record RecaptchaResponse(
            boolean success,
            @JsonProperty("challenge_ts") String challengeTs,
            String hostname,
            @JsonProperty("error-codes") List<String> errorCodes
    ) {}
}

