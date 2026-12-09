---
title: Project: Library service
slug: project-library-service
section: spring
description: This service asks for a signed token on a write, leaves the read open, and shows health.
tags: [capstone, jwt, health, crud]
template: concept
code: java
---

## Why it matters

The token, the health check, the validation, and the row lived in separate chapters. One service keeps them together. A write is closed until Meera has a token. A read is open. Health is open for a balancer. Without this split you put one rule on every call.

An interviewer wants that split: JWT on the write, not on the read, `400` for a blank name, `404` for a missing id. A JWT is a signed token the client sends back so the server knows who they are.

Where you'll see this in a real job: creating a row asks for a login, and showing a row does not. `LibraryGate` returns `401`, login `200`, create `201`, then GET `200`. `LibraryCheck` returns health `UP`, a blank name as `400`, and id `9` as `404`. The slice test does not open a database. The full test `LibraryWallTest` locks both the token and the health body.

## Definition

This service is an API for one card. A write needs a signed token. A read and health do not. A bad body stops in validation. A missing id is not found. A DTO is a small object you send across the API, not the database entity.

A tiny example: POST `/cards` with no bearer is `401`. After the token, that same POST is `201` and `{"id":1,"name":"Meera","fee":40}`.

## How it works

### Write and read

The `SecurityFilterChain` marks `/login` and `/actuator/health` as `permitAll`. `permitAll` means the call can run with no token. `GET /cards/**` is `permitAll` too. Everything else, which means POST, is `authenticated`. So the first POST with no header is `401`, before the controller. `401` means the caller was not identified. Login with `Meera` and `desk-40` returns `200` and a token. `desk-40` is the sample password. The token is not printed, because its time changes on every run. The next POST, with `Authorization: Bearer`, is `201`. `201` means the row was created. The body is the view: id `1`, name `Meera`, fee `40`. GET `/cards/1` with no token is `200` and that same JSON. A read does not need a token. The split is deliberate.

The entity `GateRow` stays in the table. `GateForm` is the request, with `@NotBlank` on the name. `@NotBlank` means the name string cannot be empty. `GateView` is the response. The service builds the row and returns the view. The controller does not return the entity. The id is `1` from IDENTITY, because this is the first insert and memory H2 starts empty. IDENTITY means the database picks the next number.

### Health, 400, and 404

`LibraryCheck` is a separate process. Actuator exposes the health endpoint. An endpoint is a URL a client can call. Health is `200` and the body is `{"groups":["liveness","readiness"],"status":"UP"}`. `liveness` means the process is alive. `readiness` means it can take traffic. Then a login happens, the token stays hidden, and a POST sends the blank name `""`. `@Valid` stops it before the method. Advice returns `400` and `{"error":"name"}`. `400` means the client sent a bad body. GET `/cards/9` is `404` and `{"error":"missing"}`, because that id does not exist. `404` means the id was not found. A missing read does not need a token, because GET is open.

`LibrarySliceTest` is a `@WebMvcTest`, with filters off and the service stubbed. A slice is only the web layer, not the full context. It expects `201` and that same JSON, with no H2 and no token. It does not check the token rule. `LibraryWallTest` is the full context: `401`, `201`, the open GET, the health string, `400`, and `404`. Both tests run under Maven when the security and actuator profiles are on. The slice is on the default test run.

| | write | read | health |
| --- | --- | --- | --- |
| What it is | A new card | Showing one card | Whether the process is UP |
| Syntax | POST `/cards` with a bearer | GET `/cards/{id}` | GET `/actuator/health` |
| When to use | When a row must change | When the slip is shown | When a balancer asks |
| Speed or memory | One insert | One find | A small JSON body |
| Common pitfall | Expecting 201 with no token | Demanding 401 on the read | Opening env with include=* |

Which one should you pick? A token on the write. Not on the read, in this sample. Health stays public, status only. If a later read must be private, mark GET authenticated. The contract today is this split.

## Example

The token rule and one card first. Then health and two errors. Guess: `401`, `200`, `201`, the view, `200`, the view, then health `200`, the UP JSON, `400`, name, `404`, missing.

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
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RestControllerAdvice;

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
public class LibraryGate {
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
    public static void main(String[] args) throws Exception {
        // The token is not printed. A write without it is 401.
        boot(args, (http, port, token) -> {
            System.out.println(send(http, port, "POST", "/cards", "{\"name\":\"Meera\",\"fee\":40}", null).statusCode());
            HttpResponse<String> login = send(http, port, "POST", "/login", "{\"name\":\"Meera\",\"password\":\"desk-40\"}", null);
            System.out.println(login.statusCode());
            HttpResponse<String> made = send(http, port, "POST", "/cards", "{\"name\":\"Meera\",\"fee\":40}", login.body());
            System.out.println(made.statusCode());
            System.out.println(made.body());
            HttpResponse<String> read = send(http, port, "GET", "/cards/1", null, null);
            System.out.println(read.statusCode());
            System.out.println(read.body());
        });
    }
    interface Run { void go(HttpClient http, String port, String token) throws Exception; }
    static void boot(String[] args, Run run) throws Exception {
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("management.endpoints.web.exposure.include", "health");
        System.setProperty("management.endpoint.health.show-details", "never");
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:gate;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        System.setProperty("spring.jpa.hibernate.ddl-auto", "create-drop");
        System.setProperty("spring.jpa.open-in-view", "false");
        try (var ctx = SpringApplication.run(LibraryGate.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            run.go(HttpClient.newHttpClient(), port, null);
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
{"id":1,"name":"Meera","fee":40}
200
{"id":1,"name":"Meera","fee":40}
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
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RestControllerAdvice;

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
public class LibraryCheck {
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
    public static void main(String[] args) throws Exception {
        // Health stays open. A blank name is 400. A missing id is 404.
        boot(args, (http, port, token) -> {
            HttpResponse<String> health = send(http, port, "GET", "/actuator/health", null, null);
            System.out.println(health.statusCode());
            System.out.println(health.body());
            HttpResponse<String> login = send(http, port, "POST", "/login", "{\"name\":\"Meera\",\"password\":\"desk-40\"}", null);
            HttpResponse<String> blank = send(http, port, "POST", "/cards", "{\"name\":\"\",\"fee\":40}", login.body());
            System.out.println(blank.statusCode());
            System.out.println(blank.body());
            HttpResponse<String> miss = send(http, port, "GET", "/cards/9", null, null);
            System.out.println(miss.statusCode());
            System.out.println(miss.body());
        });
    }
    interface Run { void go(HttpClient http, String port, String token) throws Exception; }
    static void boot(String[] args, Run run) throws Exception {
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("management.endpoints.web.exposure.include", "health");
        System.setProperty("management.endpoint.health.show-details", "never");
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:check;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        System.setProperty("spring.jpa.hibernate.ddl-auto", "create-drop");
        System.setProperty("spring.jpa.open-in-view", "false");
        try (var ctx = SpringApplication.run(LibraryCheck.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            run.go(HttpClient.newHttpClient(), port, null);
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
```

The first line of `LibraryGate` is the POST with no token. Login is `200`. Create is `201`. GET of that card is `200`. `LibraryCheck` starts with health, then the blank name, then id `9`. The token is not printed in that file either. The two processes use separate H2 memory.

Line by line, `LibraryGate` posts with no header, then logs in, then posts with the token, then GETs with no token. `LibraryCheck` reads health, logs in and sends a blank name, then GETs id `9`. Advice writes the `400` and the `404`.

Try it yourself. Why is GET `/cards/1` `200` with no token?

:::answer
The chain marks GET /cards/** as permitAll. POST goes through anyRequest and is authenticated. So a POST with no bearer is 401, and a GET with no bearer is 200. That is the split in this sample.
:::

## Common mistakes

- Marking the read authenticated too, so the open GET becomes `401`.
- Pasting the token into the output. It changes on every run.
- Setting `include=*` on health. Env and beans leave the process.
- Returning the entity as JSON. The view has id, name, and fee.
- Expecting the slice test to check JWT. Filters are off in that test.
- Putting `create-drop` on a shared database. This is memory H2.

## Summary

- **Write.** POST with no token is `401`. Login is `200` and the token stays hidden.
- **Card.** With the token, create is `201`, body id `1`, Meera, fee `40`.
- **Read.** GET with no token is `200` and that same JSON.
- **Health.** The status is `200` and the body status is `UP`, with the groups.
- **Errors.** A blank name is `400` and `name`. Id `9` is `404` and `missing`.

The next work is to join this service with the other courses. This stack is enough for now: JPA, validation, advice, JWT, health, and a slice test.

## Practice

1. What are the first and third status lines of `LibraryGate`?

:::answer
The first is 401, the POST with no bearer. Login 200 sits between them. The third is 201, the POST with the token, body id 1 name Meera fee 40. After that, GET is 200 with the same body.
:::

2. Why does `LibraryCheck` return `400` for a blank name only when a token is present?

:::answer
POST is authenticated. With no token the call never reaches validation, and the status is 401. After the token, @Valid rejects the blank name and advice returns error name. GET 9 does not need a token. It is 404 missing.
:::

## Interview Q&A

:::qa
Why is JWT on the write and not on the read?
---
A new card changes the database, so the caller has to be identified. A JWT is a signed token the client sends back so the server knows who they are. LibraryGate returns 401 for a POST with no token. Showing an existing card is open in this sample, and GET is 200 with no bearer. Health is open too, for a balancer. This is a choice, not a universal rule. A later GET can be marked authenticated. The contract today is this split, and the test locks it.
:::

:::qa
What do the slice test and LibraryWallTest check differently?
---
LibrarySliceTest is a WebMvcTest, filters off, service stubbed. It expects 201 and the JSON id 1 Meera fee 40, with no H2 and no token. LibraryWallTest is the full context. It checks 401, then 201, the open GET, the health UP string, 400 name, and 404 missing. The slice does not see the token rule. The full test does.
:::

:::qa
Why is id 1 the same on every run?
---
H2 memory starts empty. The first insert is 1 from IDENTITY. LibraryGate does one POST that saves. The other process, LibraryCheck, does not save a card, because the blank request stops at 400. GET 9 is missing. The token text is not locked. The id is.
:::

:::qa
Why is health public on this service?
---
Actuator exposes the health endpoint, and the include list is only health. The body is the groups and status UP, not the cards. LibraryCheck prints that string. Info and metrics are not in this program's calls, and the exposure does not open them. A balancer reads this path with no token. Env and beans are not here.
:::

:::qa
Why does advice keep 400 and 404 apart?
---
A blank name is MethodArgumentNotValidException, field name, status 400. A missing id is MissingGate, status 404, error missing. Both JSON bodies share one shape, the error field. The status differs. Boot's timestamp JSON does not appear, because both handlers exist. LibraryCheck prints both lines.
:::
