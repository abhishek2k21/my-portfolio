---
title: "Project: Library service"
slug: project-library-service
section: spring
description: BCrypt + JWT exp, Location 201, Pageable list, @PreAuthorize 403, 404 handling, aur Actuator health ke saath poora Spring Boot 4.2.0 CRUD service.
tags: [capstone, crud, jwt, pageable, actuator]
template: concept
code: java
---

## Why it matters

Testing, security, validation, JPA, aur Actuator pichle chapters mein alag-alag the. Ek asli service in sabko saath laati hai: reads open rehte hain, writes ko valid short-lived JWT chahiye (missing/expired par `401`), delete ko `ROLE_ADMIN` chahiye (`ROLE_USER` par `403`), create `201` ke saath `Location` header deta hai, aur health load balancer ke liye khula rehta hai.

Interviewers is capstone pattern se check karte hain ki aapke status codes (`200`, `201`, `204`, `400`, `401`, `403`, `404`) aapke asli Spring Security aur `@RestControllerAdvice` code se match karte hain ya nahi.

Asli job mein: `Pageable` listing, `BCrypt` login, aur Actuator probes ke saath ek full CRUD REST service. Yahan `LibraryGate` `401`, `200` login, `201` + `Location` header, `200` `PUT` update, `200` `Pageable` list, aur `ROLE_USER` par `DELETE` `403` dikhata hai; `LibraryCheck` `UP` health, `400` validation, aur missing `GET`/`DELETE` par `404` dikhata hai.

## Definition

Library front desk ki tarah socho: koi bhi catalog dekh sakta hai (`GET /cards`), card issue ya update karne ke liye valid unexpired badge (`JWT` + `BCrypt` + `exp`) chahiye (`POST`/`PUT`), aur record delete sirf head librarian (`ROLE_ADMIN`) kar sakta hai (`DELETE`).

Yeh capstone service `GateRow` par ek full CRUD REST API hai jismein DTOs (`GateForm`, `GateView`), `BCryptPasswordEncoder` + `UserDetailsService`, `${JWT_SECRET}` se signed short-lived JWTs (`iat`/`exp`), `@PreAuthorize` role check, `Pageable` pagination, aur `/actuator/health` shaamil hain.

## How it works

### Dependency setup: Boot 4.2.0 vs Boot 3.x

```xml
<!-- Spring Boot 4.2.0 (Boot 3.x mein webmvc ki jagah spring-boot-starter-web) -->
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-webmvc</artifactId></dependency>
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-data-jpa</artifactId></dependency>
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-validation</artifactId></dependency>
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-security</artifactId></dependency>
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-oauth2-resource-server</artifactId></dependency>
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-actuator</artifactId></dependency>
```

### Full CRUD, `Location` header, aur `Pageable`

- **Create (`POST /cards`):** `@Valid GateForm` validate karke `GateRow` save karta hai aur `ResponseEntity.created(URI.create("/cards/" + view.id())).body(view)` (`201 Created` + `Location` header) lautata hai.
- **Read & List (`GET /cards/{id}`, `GET /cards`):** `GET /cards` `Pageable` leta hai aur `Page<GateView>` (`page`, `size`, `sort`) lautata hai. `GET /cards/{id}` `200` deta hai ya `MissingGate` throw karke `404` deta hai.
- **Update (`PUT /cards/{id}`):** Existing row ka `name` aur `fee` update karta hai (`200`), ya `MissingGate` (`404`) throw karta hai.
- **Delete (`DELETE /cards/{id}`):** `@PreAuthorize("hasRole('ADMIN')")` se protected—`ROLE_USER` token ko `403 Forbidden` milta hai, jabki `ROLE_ADMIN` ko `204 No Content` (ya missing id par `404`).

### Auth, `exp`, aur Actuator health

`GateAuth` `UserDetailsService` se user load karta hai, `BCryptPasswordEncoder.matches()` se password check karta hai, aur config/env ke `${JWT_SECRET}` se 15-minute ka JWT (`issuedAt` + `expiresAt` + `roles` claim) sign karta hai. `SecurityFilterChain` `/login`, `/actuator/health`, aur `GET /cards/**` ko `permitAll` rakhta hai, aur writes par missing/invalid/expired JWT ke liye `401` deta hai.

| Operation | Auth required | Success | Error codes |
| --- | --- | --- | --- |
| `POST /cards` | Valid JWT (missing/expired par `401`) | `201` + `Location: /cards/{id}` | `400` (`@Valid`), `401` |
| `GET /cards` (`Pageable`) | `permitAll` | `200` `Page<GateView>` | — |
| `PUT /cards/{id}` | Valid JWT | `200` `GateView` | `400`, `401`, `404` |
| `DELETE /cards/{id}` | `ROLE_ADMIN` (`@PreAuthorize`) | `204 No Content` | `401`, `403` (`ROLE_USER`), `404` |
| `GET /actuator/health` | `permitAll` | `200` `{"groups":["liveness","readiness"],"status":"UP"}` | — |

## Example

Pehle `LibraryGate` unauthenticated `401`, `BCrypt` login (`200`), `POST /cards` (`201` + `Location: /cards/1`), `PUT /cards/1` (`200`), `GET /cards?page=0&size=5` (`200`), aur `ROLE_USER` se `DELETE /cards/1` (`403`) test karta hai. Doosre mein `LibraryCheck` health (`200`), blank name (`400`), aur missing `GET`/`DELETE` (`404`) dikhata hai.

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

Khud try karo. `LibraryGate` mein `DELETE /cards/1` `403` kyun deta hai jabki `LibraryCheck` mein `DELETE /cards/9` `404` deta hai?

:::answer
LibraryGate mein Meera ke paas ROLE_USER hai, isliye @PreAuthorize("hasRole('ADMIN')") controller method chalne se pehle hi 403 Forbidden de deta hai. LibraryCheck mein Admin ke paas ROLE_ADMIN hai, isliye authorization pass hoti hai aur service.delete(9L) MissingGate throw karta hai jise GateAdvice 404 banata hai.
:::

## Common mistakes

- `POST /cards` par `201` return karte waqt `Location` header (`/cards/{id}`) bhool jaana.
- `GET /cards` se `Pageable` ke bina poori `List<GateRow>` return karna, jisse bade table par memory bhar sakti hai.
- Passwords ko plaintext `.equals()` se compare karna ya JWT par `exp` claim na lagana.
- Authenticated `ROLE_USER` ke `@PreAuthorize("hasRole('ADMIN')")` endpoint call karne par `403` ki jagah `401` expect karna.
- JWT signing key ko `${JWT_SECRET}` se load karne ke bajaye source mein hardcode karna.

## Summary

- **Full CRUD.** `POST` (`201` + `Location`), `GET` (`200` + `Pageable`), `PUT` (`200`), aur `DELETE` (`204` ya `404`).
- **Authentication (`401`).** `/login` par `BCryptPasswordEncoder` + `UserDetailsService`, aur `${JWT_SECRET}` se signed 15-minute `exp` JWTs.
- **Authorization (`403`).** `@PreAuthorize("hasRole('ADMIN')")` `DELETE /cards/{id}` ko `ROLE_USER` se bachata hai.
- **Validation & errors.** `@Valid` `400` deta hai, aur missing IDs `@RestControllerAdvice` se `404` dete hain.
- **Health.** `/actuator/health` load balancers ke liye `show-details=never` ke saath `permitAll` rehta hai.

Agla chapter is monolith ko independent microservices mein todta hai—`RestClient`, idempotency keys, exponential backoff retries, circuit breakers, aur Kafka outbox events ke saath.

## Practice

1. `Admin` `POST /cards` par `{"name":"Asha","fee":75}` bhejta hai aur `201` paata hai. `Location` header kya hoga, aur `GET /cards?page=0&size=2` kya lautayega?

:::answer
Location /cards/{id} (jaise /cards/1) hoga. GET /cards?page=0&size=2 200 OK ke saath paginated Page<GateView> JSON dega jismein content mein max 2 items aur totalElements/totalPages metadata hoga.
:::

2. Ek client `PUT /cards/1` par ek **expired** JWT (`exp` past mein) bhejta hai. API kaun sa status code lautayegi aur kyun?

:::answer
401 Unauthorized. JwtDecoder controller chalne se pehle hi authentication ke dauran expired exp claim ko reject kar deta hai.
:::

## Interview Q&A

:::qa
POST /cards par 201 Created ke saath Location header kyun return karte hain?
---
201 Created client ko batata hai ki naya resource persist ho gaya hai, aur Location header (/cards/{id}) REST/HTTP standards ke mutabik naye bane resource ka canonical URI deta hai.
:::

:::qa
GET /cards par raw List ki jagah Pageable kyun use karte hain?
---
Unbounded List lakhon rows memory mein laa sakti hai aur network saturate kar sakti hai. Pageable database query level par LIMIT/OFFSET (page, size, sort) lagata hai aur bounded Page<GateView> return karta hai.
:::

:::qa
Is Library service mein 401, 403, aur 404 mein kya farak hai?
---
401 ka matlab authentication fail hua (missing, invalid, ya expired JWT, ya galat BCrypt password). 403 ka matlab caller authenticated hai (jaise ROLE_USER) par permission nahi hai (@PreAuthorize("hasRole('ADMIN')")). 404 ka matlab caller authorized hai par requested card ID exist nahi karti.
:::

### Interview me ye bolo:

- "Hamara CRUD controller `POST` par `201` + `Location` header, `GET` par `Pageable` ke saath `Page<GateView>`, `PUT` par `200`, aur `DELETE` par `204` return karta hai."
- "Authentication `BCryptPasswordEncoder` aur 15-minute `exp` JWTs (`401` on failure) se hoti hai, jabki `@PreAuthorize("hasRole('ADMIN')")` admin-only deletes par `403` enforce karta hai."
- "Sirf `/login`, `/actuator/health`, aur read routes `permitAll` hain; saare writes stateless hain aur `@Valid` (`400`) tatha `@RestControllerAdvice` (`404`) se validated hain."
