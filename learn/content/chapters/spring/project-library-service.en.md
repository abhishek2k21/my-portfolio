---
title: "Project: Library service"
slug: project-library-service
section: spring
description: Complete Spring Boot 4.2.0 CRUD service with BCrypt + JWT exp, Location 201, Pageable list, @PreAuthorize 403, 404 handling, and Actuator health.
tags: [capstone, crud, jwt, pageable, actuator]
template: concept
code: java
---

## Why it matters

Testing, security, validation, JPA, and Actuator lived in separate chapters. A real service ties them together: reads stay open, writes require a valid short-lived JWT (`401` if missing/expired), deletes require `ROLE_ADMIN` (`403` for `ROLE_USER`), creates return `201` with a `Location` header, and health stays open for load balancers.

Interviewers use this capstone pattern to check whether your status codes (`200`, `201`, `204`, `400`, `401`, `403`, `404`) match your actual Spring Security and `@RestControllerAdvice` code.

Where you'll see this in a real job: a full CRUD REST service with `Pageable` listing, `BCrypt` login, and Actuator probes. Here, `LibraryGate` exercises `401`, `200` login, `201` + `Location` header, `200` `PUT` update, `200` `Pageable` list, and `403` on `DELETE` as `ROLE_USER`; `LibraryCheck` exercises `UP` health, `400` validation, and `404` on missing `GET`/`DELETE`.

## Definition

Think of a library front desk: anyone can browse the catalog (`GET /cards`), only a badge-holder with an unexpired pass can issue or update a card (`POST`/`PUT`), and only the head librarian (`ROLE_ADMIN`) can delete a record (`DELETE`).

This capstone service is a full CRUD REST API over `GateRow` using DTOs (`GateForm`, `GateView`), `BCryptPasswordEncoder` + `UserDetailsService`, short-lived JWTs (`iat`/`exp`) signed with `${JWT_SECRET}`, `@PreAuthorize` role enforcement, `Pageable` pagination, and `/actuator/health`.

## How it works

### Dependency setup: Boot 4.2.0 vs Boot 3.x

```xml
<!-- Spring Boot 4.2.0 (Boot 3.x uses spring-boot-starter-web instead of webmvc) -->
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-webmvc</artifactId></dependency>
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-data-jpa</artifactId></dependency>
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-validation</artifactId></dependency>
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-security</artifactId></dependency>
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-oauth2-resource-server</artifactId></dependency>
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-actuator</artifactId></dependency>
```

### Full CRUD, `Location` header, and `Pageable`

- **Create (`POST /cards`):** Validates `@Valid GateForm`, saves `GateRow`, and returns `ResponseEntity.created(URI.create("/cards/" + view.id())).body(view)` (`201 Created` + `Location` header).
- **Read & List (`GET /cards/{id}`, `GET /cards`):** `GET /cards` accepts `Pageable` and returns `Page<GateView>` (`page`, `size`, `sort`). `GET /cards/{id}` returns `200` or throws `MissingGate` -> `404`.
- **Update (`PUT /cards/{id}`):** Updates `name` and `fee` for an existing row (`200`), or throws `MissingGate` (`404`).
- **Delete (`DELETE /cards/{id}`):** Guarded by `@PreAuthorize("hasRole('ADMIN')")`—a `ROLE_USER` token gets `403 Forbidden`, while `ROLE_ADMIN` gets `204 No Content` (or `404` if the id does not exist).

### Auth, `exp`, and Actuator health

`GateAuth` loads users from `UserDetailsService`, verifies passwords with `BCryptPasswordEncoder.matches()`, and signs a 15-minute JWT (`issuedAt` + `expiresAt`) with a `roles` claim using `${JWT_SECRET}` from config/environment. `SecurityFilterChain` permits `/login`, `/actuator/health`, and `GET /cards/**`, requiring authentication (`401` on missing/invalid/expired JWT) for all writes.

| Operation | Auth required | Success | Error codes |
| --- | --- | --- | --- |
| `POST /cards` | Valid JWT (`401` if missing/expired) | `201` + `Location: /cards/{id}` | `400` (`@Valid`), `401` |
| `GET /cards` (`Pageable`) | `permitAll` | `200` `Page<GateView>` | — |
| `PUT /cards/{id}` | Valid JWT | `200` `GateView` | `400`, `401`, `404` |
| `DELETE /cards/{id}` | `ROLE_ADMIN` (`@PreAuthorize`) | `204 No Content` | `401`, `403` (`ROLE_USER`), `404` |
| `GET /actuator/health` | `permitAll` | `200` `{"groups":["liveness","readiness"],"status":"UP"}` | — |

## Example

First, `LibraryGate` tests unauthenticated `401`, `BCrypt` login (`200`), `POST /cards` (`201` + `Location: /cards/1`), `PUT /cards/1` (`200`), `GET /cards?page=0&size=5` (`200`), and `DELETE /cards/1` as `ROLE_USER` (`403`). Second, `LibraryCheck` tests health (`200`), blank name (`400`), and missing `GET`/`DELETE` (`404`).

```java LibraryGate.java run
package dev.learn.library;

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
import java.time.Instant;
import java.util.List;
import java.util.Map;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter;
import org.springframework.security.oauth2.server.resource.authentication.JwtGrantedAuthoritiesConverter;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RestControllerAdvice;

record GateLogin(String name, String password) {}
record GateForm(@NotBlank String name, int fee) {}
record GateView(Long id, String name, int fee) {}
record GateErr(String error) {}
class MissingGate extends RuntimeException {}

@Entity
class GateRow {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    private String name;
    private int fee;
    public GateRow() {}
    public GateRow(String name, int fee) { this.name = name; this.fee = fee; }
    public Long getId() { return id; }
    public String getName() { return name; }
    public int getFee() { return fee; }
    public void update(String name, int fee) { this.name = name; this.fee = fee; }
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
    public Page<GateView> list(Pageable pageable) {
        return repo.findAll(pageable).map(r -> new GateView(r.getId(), r.getName(), r.getFee()));
    }
    public GateView one(Long id) {
        GateRow row = repo.findById(id).orElseThrow(MissingGate::new);
        return new GateView(row.getId(), row.getName(), row.getFee());
    }
    public GateView update(Long id, GateForm form) {
        GateRow row = repo.findById(id).orElseThrow(MissingGate::new);
        row.update(form.name(), form.fee());
        GateRow saved = repo.save(row);
        return new GateView(saved.getId(), saved.getName(), saved.getFee());
    }
    public void delete(Long id) {
        if (!repo.existsById(id)) throw new MissingGate();
        repo.deleteById(id);
    }
}

@RestController
class GateAuth {
    private final UserDetailsService users;
    private final PasswordEncoder passwordEncoder;
    private final JwtEncoder encoder;
    public GateAuth(UserDetailsService users, PasswordEncoder passwordEncoder, JwtEncoder encoder) {
        this.users = users; this.passwordEncoder = passwordEncoder; this.encoder = encoder;
    }
    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody GateLogin body) {
        var user = users.loadUserByUsername(body.name());
        if (!passwordEncoder.matches(body.password(), user.getPassword())) return ResponseEntity.status(401).build();
        Instant now = Instant.now();
        List<String> roles = user.getAuthorities().stream().map(GrantedAuthority::getAuthority).toList();
        JwtClaimsSet claims = JwtClaimsSet.builder()
            .subject(user.getUsername()).issuedAt(now).expiresAt(now.plusSeconds(900)).claim("roles", roles).build();
        return ResponseEntity.ok(encoder.encode(JwtEncoderParameters.from(JwsHeader.with(MacAlgorithm.HS256).build(), claims)).getTokenValue());
    }
}

@RestController
class GateDesk {
    private final GateService service;
    public GateDesk(GateService service) { this.service = service; }
    @PostMapping("/cards")
    public ResponseEntity<GateView> create(@Valid @RequestBody GateForm form) {
        GateView view = service.create(form);
        return ResponseEntity.created(URI.create("/cards/" + view.id())).body(view);
    }
    @GetMapping("/cards")
    public Page<GateView> list(Pageable pageable) { return service.list(pageable); }
    @GetMapping("/cards/{id}")
    public GateView one(@PathVariable("id") Long id) { return service.one(id); }
    @PutMapping("/cards/{id}")
    public GateView update(@PathVariable("id") Long id, @Valid @RequestBody GateForm form) { return service.update(id, form); }
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/cards/{id}")
    public ResponseEntity<Void> delete(@PathVariable("id") Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}

@RestControllerAdvice
class GateAdvice {
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<GateErr> bad(MethodArgumentNotValidException ex) {
        return ResponseEntity.status(400).body(new GateErr(ex.getBindingResult().getFieldErrors().get(0).getField()));
    }
    @ExceptionHandler(MissingGate.class)
    public ResponseEntity<GateErr> missing() { return ResponseEntity.status(404).body(new GateErr("missing")); }
}

@SpringBootApplication
@EnableMethodSecurity
public class LibraryGate {
    @Bean PasswordEncoder passwordEncoder() { return new BCryptPasswordEncoder(); }
    @Bean UserDetailsService users(PasswordEncoder enc) {
        var store = Map.of(
            "Meera", User.withUsername("Meera").password(enc.encode("desk-40")).roles("USER").build(),
            "Admin", User.withUsername("Admin").password(enc.encode("admin-99")).roles("ADMIN").build());
        return name -> {
            var u = store.get(name);
            if (u == null) throw new UsernameNotFoundException(name);
            return User.withUserDetails(u).build();
        };
    }
    @Bean SecretKey jwtKey(@Value("${jwt.secret}") String secret) {
        return new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256");
    }
    @Bean JwtEncoder jwtEncoder(SecretKey key) { return new NimbusJwtEncoder(new ImmutableSecret<>(key)); }
    @Bean JwtDecoder jwtDecoder(SecretKey key) { return NimbusJwtDecoder.withSecretKey(key).macAlgorithm(MacAlgorithm.HS256).build(); }
    @Bean JwtAuthenticationConverter jwtAuthConverter() {
        var g = new JwtGrantedAuthoritiesConverter();
        g.setAuthoritiesClaimName("roles");
        g.setAuthorityPrefix("");
        var c = new JwtAuthenticationConverter();
        c.setJwtGrantedAuthoritiesConverter(g);
        return c;
    }
    @Bean SecurityFilterChain chain(HttpSecurity http) throws Exception {
        return http.csrf(AbstractHttpConfigurer::disable)
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(a -> a
                .requestMatchers("/login", "/actuator/health").permitAll()
                .requestMatchers(HttpMethod.GET, "/cards/**").permitAll()
                .anyRequest().authenticated())
            .oauth2ResourceServer(o -> o.jwt(j -> {}))
            .build();
    }

    public static void main(String[] args) throws Exception {
        boot(args, (http, port) -> {
            System.out.println(send(http, port, "POST", "/cards", "{\"name\":\"Meera\",\"fee\":40}", null).statusCode());
            HttpResponse<String> login = send(http, port, "POST", "/login", "{\"name\":\"Meera\",\"password\":\"desk-40\"}", null);
            System.out.println(login.statusCode());
            HttpResponse<String> made = send(http, port, "POST", "/cards", "{\"name\":\"Meera\",\"fee\":40}", login.body());
            System.out.println(made.statusCode());
            System.out.println(made.headers().firstValue("Location").orElse(""));
            System.out.println(made.body());
            HttpResponse<String> updated = send(http, port, "PUT", "/cards/1", "{\"name\":\"Meera\",\"fee\":60}", login.body());
            System.out.println(updated.statusCode());
            System.out.println(updated.body());
            System.out.println(send(http, port, "GET", "/cards?page=0&size=5", null, null).statusCode());
            System.out.println(send(http, port, "DELETE", "/cards/1", null, login.body()).statusCode());
        });
    }

    interface Run { void go(HttpClient http, String port) throws Exception; }
    static void boot(String[] args, Run run) throws Exception {
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("jwt.secret", System.getenv().getOrDefault("JWT_SECRET", "library-desk-sample-key-32bytes!"));
        System.setProperty("management.endpoints.web.exposure.include", "health");
        System.setProperty("management.endpoint.health.show-details", "never");
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:gate;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        System.setProperty("spring.jpa.hibernate.ddl-auto", "create-drop");
        System.setProperty("spring.jpa.open-in-view", "false");
        try (var ctx = SpringApplication.run(LibraryGate.class, args)) {
            run.go(HttpClient.newHttpClient(), ctx.getEnvironment().getProperty("local.server.port"));
        }
    }
    static HttpResponse<String> send(HttpClient http, String port, String method, String path, String json, String token) throws Exception {
        HttpRequest.Builder b = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + path));
        if (token != null) b.header("Authorization", "Bearer " + token);
        if (json == null) b.method(method, HttpRequest.BodyPublishers.noBody());
        else b.header("Content-Type", "application/json").method(method, HttpRequest.BodyPublishers.ofString(json));
        return http.send(b.build(), HttpResponse.BodyHandlers.ofString());
    }
}
```

**Expected output**

```output
401
200
201
/cards/1
{"id":1,"name":"Meera","fee":40}
200
{"id":1,"name":"Meera","fee":60}
200
403
```

```java LibraryCheck.java run
package dev.learn.library;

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
import java.time.Instant;
import java.util.List;
import java.util.Map;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter;
import org.springframework.security.oauth2.server.resource.authentication.JwtGrantedAuthoritiesConverter;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RestControllerAdvice;

record GateLogin(String name, String password) {}
record GateForm(@NotBlank String name, int fee) {}
record GateView(Long id, String name, int fee) {}
record GateErr(String error) {}
class MissingGate extends RuntimeException {}

@Entity
class GateRow {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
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
    public void delete(Long id) {
        if (!repo.existsById(id)) throw new MissingGate();
        repo.deleteById(id);
    }
}

@RestController
class GateAuth {
    private final UserDetailsService users;
    private final PasswordEncoder passwordEncoder;
    private final JwtEncoder encoder;
    public GateAuth(UserDetailsService users, PasswordEncoder passwordEncoder, JwtEncoder encoder) {
        this.users = users; this.passwordEncoder = passwordEncoder; this.encoder = encoder;
    }
    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody GateLogin body) {
        var user = users.loadUserByUsername(body.name());
        if (!passwordEncoder.matches(body.password(), user.getPassword())) return ResponseEntity.status(401).build();
        Instant now = Instant.now();
        List<String> roles = user.getAuthorities().stream().map(GrantedAuthority::getAuthority).toList();
        JwtClaimsSet claims = JwtClaimsSet.builder()
            .subject(user.getUsername()).issuedAt(now).expiresAt(now.plusSeconds(900)).claim("roles", roles).build();
        return ResponseEntity.ok(encoder.encode(JwtEncoderParameters.from(JwsHeader.with(MacAlgorithm.HS256).build(), claims)).getTokenValue());
    }
}

@RestController
class GateDesk {
    private final GateService service;
    public GateDesk(GateService service) { this.service = service; }
    @PostMapping("/cards")
    public ResponseEntity<GateView> create(@Valid @RequestBody GateForm form) {
        GateView view = service.create(form);
        return ResponseEntity.created(URI.create("/cards/" + view.id())).body(view);
    }
    @GetMapping("/cards/{id}")
    public GateView one(@PathVariable("id") Long id) { return service.one(id); }
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/cards/{id}")
    public ResponseEntity<Void> delete(@PathVariable("id") Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}

@RestControllerAdvice
class GateAdvice {
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<GateErr> bad(MethodArgumentNotValidException ex) {
        return ResponseEntity.status(400).body(new GateErr(ex.getBindingResult().getFieldErrors().get(0).getField()));
    }
    @ExceptionHandler(MissingGate.class)
    public ResponseEntity<GateErr> missing() { return ResponseEntity.status(404).body(new GateErr("missing")); }
}

@SpringBootApplication
@EnableMethodSecurity
public class LibraryCheck {
    @Bean PasswordEncoder passwordEncoder() { return new BCryptPasswordEncoder(); }
    @Bean UserDetailsService users(PasswordEncoder enc) {
        var store = Map.of("Admin", User.withUsername("Admin").password(enc.encode("admin-99")).roles("ADMIN").build());
        return name -> {
            var u = store.get(name);
            if (u == null) throw new UsernameNotFoundException(name);
            return User.withUserDetails(u).build();
        };
    }
    @Bean SecretKey jwtKey(@Value("${jwt.secret}") String secret) {
        return new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256");
    }
    @Bean JwtEncoder jwtEncoder(SecretKey key) { return new NimbusJwtEncoder(new ImmutableSecret<>(key)); }
    @Bean JwtDecoder jwtDecoder(SecretKey key) { return NimbusJwtDecoder.withSecretKey(key).macAlgorithm(MacAlgorithm.HS256).build(); }
    @Bean JwtAuthenticationConverter jwtAuthConverter() {
        var g = new JwtGrantedAuthoritiesConverter();
        g.setAuthoritiesClaimName("roles");
        g.setAuthorityPrefix("");
        var c = new JwtAuthenticationConverter();
        c.setJwtGrantedAuthoritiesConverter(g);
        return c;
    }
    @Bean SecurityFilterChain chain(HttpSecurity http) throws Exception {
        return http.csrf(AbstractHttpConfigurer::disable)
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(a -> a
                .requestMatchers("/login", "/actuator/health").permitAll()
                .requestMatchers(HttpMethod.GET, "/cards/**").permitAll()
                .anyRequest().authenticated())
            .oauth2ResourceServer(o -> o.jwt(j -> {}))
            .build();
    }

    public static void main(String[] args) throws Exception {
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("jwt.secret", System.getenv().getOrDefault("JWT_SECRET", "library-desk-sample-key-32bytes!"));
        System.setProperty("management.endpoints.web.exposure.include", "health");
        System.setProperty("management.endpoint.health.show-details", "never");
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:check;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        System.setProperty("spring.jpa.hibernate.ddl-auto", "create-drop");
        System.setProperty("spring.jpa.open-in-view", "false");
        try (var ctx = SpringApplication.run(LibraryCheck.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpClient http = HttpClient.newHttpClient();
            HttpResponse<String> health = send(http, port, "GET", "/actuator/health", null, null);
            System.out.println(health.statusCode());
            System.out.println(health.body());
            HttpResponse<String> login = send(http, port, "POST", "/login", "{\"name\":\"Admin\",\"password\":\"admin-99\"}", null);
            HttpResponse<String> blank = send(http, port, "POST", "/cards", "{\"name\":\"\",\"fee\":40}", login.body());
            System.out.println(blank.statusCode());
            System.out.println(blank.body());
            HttpResponse<String> miss = send(http, port, "GET", "/cards/9", null, null);
            System.out.println(miss.statusCode());
            System.out.println(miss.body());
            System.out.println(send(http, port, "DELETE", "/cards/9", null, login.body()).statusCode());
        }
    }
    static HttpResponse<String> send(HttpClient http, String port, String method, String path, String json, String token) throws Exception {
        HttpRequest.Builder b = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + path));
        if (token != null) b.header("Authorization", "Bearer " + token);
        if (json == null) b.method(method, HttpRequest.BodyPublishers.noBody());
        else b.header("Content-Type", "application/json").method(method, HttpRequest.BodyPublishers.ofString(json));
        return http.send(b.build(), HttpResponse.BodyHandlers.ofString());
    }
}
```

**Expected output**

```output
200
{"groups":["liveness","readiness"],"status":"UP"}
400
{"error":"name"}
404
{"error":"missing"}
404
```

Try it yourself. Why does `DELETE /cards/1` return `403` in `LibraryGate` while `DELETE /cards/9` returns `404` in `LibraryCheck`?

:::answer
In LibraryGate, Meera has ROLE_USER, so @PreAuthorize("hasRole('ADMIN')") rejects her with 403 Forbidden before the controller method runs. In LibraryCheck, Admin has ROLE_ADMIN, so authorization passes and service.delete(9L) throws MissingGate, which GateAdvice maps to 404.
:::

## Common mistakes

- Returning `201` on `POST /cards` without a `Location` header (`/cards/{id}`).
- Returning `List<GateRow>` from `GET /cards` instead of `Page<GateView>` with `Pageable`, risking unbounded memory usage on large tables.
- Comparing passwords with plaintext `.equals()` or omitting `exp` on issued JWTs.
- Returning `401` instead of `403` when an authenticated `ROLE_USER` calls an `@PreAuthorize("hasRole('ADMIN')")` endpoint.
- Hardcoding the JWT signing key instead of injecting `${JWT_SECRET}` from environment/config.

## Summary

- **Full CRUD.** `POST` (`201` + `Location`), `GET` (`200` + `Pageable`), `PUT` (`200`), and `DELETE` (`204` or `404`).
- **Authentication (`401`).** `BCryptPasswordEncoder` + `UserDetailsService` at `/login`, issuing 15-minute `exp` JWTs signed with `${JWT_SECRET}`.
- **Authorization (`403`).** `@PreAuthorize("hasRole('ADMIN')")` protects `DELETE /cards/{id}` from `ROLE_USER`.
- **Validation & errors.** `@Valid` returns `400`, missing IDs throw `MissingGate` -> `404` via `@RestControllerAdvice`.
- **Health.** `/actuator/health` stays `permitAll` with `show-details=never` for load balancers.

The next chapter splits this monolith into independent microservices with `RestClient`, idempotency keys, exponential backoff retries, circuit breakers, and Kafka outbox events.

## Practice

1. `Admin` sends `POST /cards` with `{"name":"Asha","fee":75}` and gets `201`. What is the `Location` header, and what does `GET /cards?page=0&size=2` return?

:::answer
Location is /cards/{id} (for example /cards/1). GET /cards?page=0&size=2 returns 200 OK with a paginated Page<GateView> JSON containing up to 2 items in content plus totalElements and totalPages metadata.
:::

2. A client sends `PUT /cards/1` with an **expired** JWT (`exp` in the past). What status code does the API return, and why?

:::answer
401 Unauthorized. JwtDecoder rejects the expired exp claim during authentication before the controller runs.
:::

## Interview Q&A

:::qa
Why return 201 Created with a Location header on POST /cards?
---
201 Created tells the client a new resource was persisted, and the Location header (/cards/{id}) gives the canonical URI of the newly created resource per REST/HTTP semantics.
:::

:::qa
Why use Pageable on GET /cards instead of returning a raw List?
---
Returning an unbounded List can load millions of rows into memory and saturate the network. Pageable adds LIMIT/OFFSET (page, size, sort) at the database query level and returns a bounded Page<GateView>.
:::

:::qa
How do 401, 403, and 404 differ in this Library service?
---
401 means authentication failed (missing, malformed, or expired JWT, or bad BCrypt password). 403 means the caller is authenticated (e.g., ROLE_USER) but lacks permission (@PreAuthorize("hasRole('ADMIN')")). 404 means the caller is authorized but the requested card ID does not exist.
:::

### Say this in the interview:

- "Our CRUD controller returns `201` with a `Location` header on `POST`, `Page<GateView>` with `Pageable` on `GET`, `200` on `PUT`, and `204` on `DELETE`."
- "Authentication uses `BCryptPasswordEncoder` and 15-minute `exp` JWTs (`401` on failure), while `@PreAuthorize("hasRole('ADMIN')")` enforces `403` on admin-only deletes."
- "Only `/login`, `/actuator/health`, and read routes are `permitAll`; all writes are stateless and validated via `@Valid` (`400`) and `@RestControllerAdvice` (`404`)."
