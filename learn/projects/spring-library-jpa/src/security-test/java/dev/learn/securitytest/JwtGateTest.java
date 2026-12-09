package dev.learn.securitytest;

import com.nimbusds.jose.jwk.source.ImmutableSecret;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import org.junit.jupiter.api.Test;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.context.annotation.Bean;
import org.springframework.http.ResponseEntity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.context.annotation.Import;
import org.springframework.web.bind.annotation.RestController;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

record Login(String name, String password) {}

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, classes = JwtGateTest.App.class, properties = {
        "spring.main.banner-mode=off",
        "logging.level.root=OFF",
        "spring.main.log-startup-info=false"
})
public class JwtGateTest {

    private static final String SAMPLE_KEY = "library-desk-sample-key-32bytes!";

    @LocalServerPort
    int port;

    @Test
    void missingWrongAndBadTokensAre401() throws Exception {
        // A desk call without a bearer, a wrong password, and a junk bearer are refused
        HttpClient http = HttpClient.newHttpClient();
        assertEquals(401, status(http, "GET", "/desk", null, null));
        assertEquals(401, status(http, "POST", "/login", "{\"name\":\"Meera\",\"password\":\"nope\"}", null));
        assertEquals(401, status(http, "GET", "/desk", null, "not-a-token"));
    }

    @Test
    void signedTokenReturnsSubject() throws Exception {
        HttpClient http = HttpClient.newHttpClient();
        HttpResponse<String> login = send(http, "POST", "/login", "{\"name\":\"Meera\",\"password\":\"desk-40\"}", null);
        assertEquals(200, login.statusCode());
        assertFalse(login.body().contains(SAMPLE_KEY));
        assertEquals(2, login.body().chars().filter(ch -> ch == '.').count());
        HttpResponse<String> desk = send(http, "GET", "/desk", null, login.body());
        assertEquals(200, desk.statusCode());
        assertEquals("Meera", desk.body());
        assertTrue(login.body().length() > 20);
    }

    private int status(HttpClient http, String method, String path, String json, String token) throws Exception {
        return send(http, method, path, json, token).statusCode();
    }

    private HttpResponse<String> send(HttpClient http, String method, String path, String json, String token) throws Exception {
        HttpRequest.Builder builder = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + path));
        if (token != null) builder.header("Authorization", "Bearer " + token);
        if (json == null) builder.method(method, HttpRequest.BodyPublishers.noBody());
        else builder.header("Content-Type", "application/json").method(method, HttpRequest.BodyPublishers.ofString(json));
        return http.send(builder.build(), HttpResponse.BodyHandlers.ofString());
    }

    @RestController
    static class DeskAuth {
        private final JwtEncoder encoder;

        DeskAuth(JwtEncoder encoder) {
            this.encoder = encoder;
        }

        @PostMapping("/login")
        ResponseEntity<String> login(@RequestBody Login body) {
            if (!"Meera".equals(body.name()) || !"desk-40".equals(body.password())) {
                return ResponseEntity.status(401).build();
            }
            JwtClaimsSet claims = JwtClaimsSet.builder().subject(body.name()).build();
            String token = encoder.encode(JwtEncoderParameters.from(JwsHeader.with(MacAlgorithm.HS256).build(), claims)).getTokenValue();
            return ResponseEntity.ok(token);
        }

        @GetMapping("/desk")
        String desk(@AuthenticationPrincipal Jwt jwt) {
            return jwt.getSubject();
        }
    }

    @SpringBootApplication
    @Import(DeskAuth.class)
    static class App {
        @Bean
        SecretKey sampleKey() {
            return new SecretKeySpec(SAMPLE_KEY.getBytes(StandardCharsets.UTF_8), "HmacSHA256");
        }

        @Bean
        JwtEncoder jwtEncoder(SecretKey sampleKey) {
            return new NimbusJwtEncoder(new ImmutableSecret<>(sampleKey));
        }

        @Bean
        JwtDecoder jwtDecoder(SecretKey sampleKey) {
            return NimbusJwtDecoder.withSecretKey(sampleKey).macAlgorithm(MacAlgorithm.HS256).build();
        }

        @Bean
        SecurityFilterChain chain(HttpSecurity http) throws Exception {
            return http
                    .csrf(AbstractHttpConfigurer::disable)
                    .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                    .authorizeHttpRequests(auth -> auth.requestMatchers("/login").permitAll().anyRequest().authenticated())
                    .oauth2ResourceServer(oauth -> oauth.jwt(jwt -> {}))
                    .build();
        }

        public static void main(String[] args) {
            SpringApplication.run(App.class, args);
        }
    }
}
