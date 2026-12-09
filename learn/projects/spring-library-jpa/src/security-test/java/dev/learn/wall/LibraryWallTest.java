package dev.learn.wall;

import com.nimbusds.jose.jwk.source.ImmutableSecret;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

record GateLogin(String name, String password) {}
record GateForm(@NotBlank String name, int fee) {}
record GateView(Long id, String name, int fee) {}
record GateErr(String error) {}

class MissingGate extends RuntimeException {}

@Entity
class GateRow {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private int fee;
    public GateRow() {}
    public GateRow(String name, int fee) { this.name = name; this.fee = fee; }
    public Long getId() { return id; }
    public String getName() { return name; }
    public int getFee() { return fee; }
}

interface GateRepo extends JpaRepository<GateRow, Long> {}

@Service
class GateService {
    private final GateRepo repo;
    public GateService(GateRepo repo) { this.repo = repo; }
    public GateView create(GateForm form) {
        GateRow row = repo.save(new GateRow(form.name(), form.fee()));
        return new GateView(row.getId(), row.getName(), row.getFee());
    }
    public GateView one(Long id) {
        GateRow row = repo.findById(id).orElseThrow(MissingGate::new);
        return new GateView(row.getId(), row.getName(), row.getFee());
    }
}

@RestController
class GateAuth {
    private final JwtEncoder encoder;
    public GateAuth(JwtEncoder encoder) { this.encoder = encoder; }
    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody GateLogin body) {
        if (!"Meera".equals(body.name()) || !"desk-40".equals(body.password())) {
            return ResponseEntity.status(401).build();
        }
        JwtClaimsSet claims = JwtClaimsSet.builder().subject(body.name()).build();
        String token = encoder.encode(JwtEncoderParameters.from(JwsHeader.with(MacAlgorithm.HS256).build(), claims)).getTokenValue();
        return ResponseEntity.ok(token);
    }
}

@RestController
class GateDesk {
    private final GateService service;
    public GateDesk(GateService service) { this.service = service; }
    @PostMapping("/cards")
    public ResponseEntity<GateView> create(@Valid @RequestBody GateForm form) {
        return ResponseEntity.status(201).body(service.create(form));
    }
    @GetMapping("/cards/{id}")
    public GateView one(@PathVariable("id") Long id) { return service.one(id); }
}

@RestControllerAdvice
class GateAdvice {
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<GateErr> bad(MethodArgumentNotValidException ex) {
        return ResponseEntity.status(400).body(new GateErr(ex.getBindingResult().getFieldErrors().get(0).getField()));
    }
    @ExceptionHandler(MissingGate.class)
    public ResponseEntity<GateErr> missing() {
        return ResponseEntity.status(404).body(new GateErr("missing"));
    }
}

@SpringBootApplication
class WallApp {
    @Bean
    SecretKey sampleKey() {
        return new SecretKeySpec("library-desk-sample-key-32bytes!".getBytes(StandardCharsets.UTF_8), "HmacSHA256");
    }
    @Bean
    JwtEncoder jwtEncoder(SecretKey sampleKey) { return new NimbusJwtEncoder(new ImmutableSecret<>(sampleKey)); }
    @Bean
    JwtDecoder jwtDecoder(SecretKey sampleKey) {
        return NimbusJwtDecoder.withSecretKey(sampleKey).macAlgorithm(MacAlgorithm.HS256).build();
    }
    @Bean
    SecurityFilterChain chain(HttpSecurity http) throws Exception {
        return http
            .csrf(AbstractHttpConfigurer::disable)
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/login", "/actuator/health").permitAll()
                .requestMatchers(HttpMethod.GET, "/cards/**").permitAll()
                .anyRequest().authenticated())
            .oauth2ResourceServer(oauth -> oauth.jwt(jwt -> {}))
            .build();
    }
}

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, classes = WallApp.class, properties = {
        "spring.main.banner-mode=off",
        "logging.level.root=OFF",
        "spring.main.log-startup-info=false",
        "management.endpoints.web.exposure.include=health",
        "management.endpoint.health.show-details=never"
})
public class LibraryWallTest {
    @LocalServerPort
    int port;

    @Test
    void writeRequiresATokenAndReadStaysOpen() throws Exception {
        // No bearer on POST is 401. The signed token creates Meera. GET does not need the token.
        java.net.http.HttpClient http = java.net.http.HttpClient.newHttpClient();
        assertEquals(401, send(http, "POST", "/cards", "{\"name\":\"Meera\",\"fee\":40}", null).statusCode());
        java.net.http.HttpResponse<String> login = send(http, "POST", "/login", "{\"name\":\"Meera\",\"password\":\"desk-40\"}", null);
        assertEquals(200, login.statusCode());
        assertEquals(false, login.body().contains("library-desk-sample-key-32bytes!"));
        java.net.http.HttpResponse<String> made = send(http, "POST", "/cards", "{\"name\":\"Meera\",\"fee\":40}", login.body());
        assertEquals(201, made.statusCode());
        assertEquals("{\"id\":1,\"name\":\"Meera\",\"fee\":40}", made.body());
        java.net.http.HttpResponse<String> read = send(http, "GET", "/cards/1", null, null);
        assertEquals(200, read.statusCode());
        assertEquals("{\"id\":1,\"name\":\"Meera\",\"fee\":40}", read.body());
    }

    @Test
    void healthValidationAndMissingStayStable() throws Exception {
        java.net.http.HttpClient http = java.net.http.HttpClient.newHttpClient();
        java.net.http.HttpResponse<String> health = send(http, "GET", "/actuator/health", null, null);
        assertEquals(200, health.statusCode());
        assertEquals("{\"groups\":[\"liveness\",\"readiness\"],\"status\":\"UP\"}", health.body());
        java.net.http.HttpResponse<String> login = send(http, "POST", "/login", "{\"name\":\"Meera\",\"password\":\"desk-40\"}", null);
        java.net.http.HttpResponse<String> blank = send(http, "POST", "/cards", "{\"name\":\"\",\"fee\":40}", login.body());
        assertEquals(400, blank.statusCode());
        assertEquals("{\"error\":\"name\"}", blank.body());
        java.net.http.HttpResponse<String> miss = send(http, "GET", "/cards/9", null, null);
        assertEquals(404, miss.statusCode());
        assertEquals("{\"error\":\"missing\"}", miss.body());
    }

    private java.net.http.HttpResponse<String> send(java.net.http.HttpClient http, String method, String path, String json, String token) throws Exception {
        java.net.http.HttpRequest.Builder b = java.net.http.HttpRequest.newBuilder(java.net.URI.create("http://127.0.0.1:" + port + path));
        if (token != null) b.header("Authorization", "Bearer " + token);
        if (json == null) b.method(method, java.net.http.HttpRequest.BodyPublishers.noBody());
        else b.header("Content-Type", "application/json").method(method, java.net.http.HttpRequest.BodyPublishers.ofString(json));
        return http.send(b.build(), java.net.http.HttpResponse.BodyHandlers.ofString());
    }
}
