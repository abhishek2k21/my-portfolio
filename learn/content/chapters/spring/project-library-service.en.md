---
title: "Project: Library service"
slug: project-library-service
section: spring
description: "Capstone service: full CRUD with pagination, expiring JWT, roles, BCrypt and ProblemDetail errors."
tags: [capstone, jwt, crud, pagination]
template: concept
code: java
---

## Why it matters

Analogy first: a library desk. Anyone can walk in and look at the books on the shelf; no ID card is needed for that. But making a new card, or tearing one up, is desk work, and tearing a card is only for the senior desk person. This service has the same rule: reading is open (no token needed — but a token that is sent must still be valid), writing needs a token, delete is ADMIN only.

The chapters so far were separate: CRUD in chapter 23, JWT in 25, health in 26, Docker in 27. The capstone joins them into one service. An interviewer asks for exactly this full flow: login, token, `201` with `Location` on create, pagination on list, `403` for the wrong role, `404` for a missing id.

One thing moves beyond chapter 25, and it is the correct model: a token does not live forever. Every token carries an `exp` claim and dies in 15 minutes. Passwords are not compared as plain text; they are matched against a BCrypt hash. The signing secret comes from the environment, not from code.

## Definition

This capstone is a card API: create, list with pagination, read one, update and delete. Reads and health need no token, but `permitAll` only covers sending no token: if an expired or invalid Bearer token is sent, the Bearer filter rejects it with `401` before authorization is even checked, even on a `permitAll` endpoint. Create and update need a valid JWT, and delete needs the ADMIN role. This API's four errors — `400`, `401`, `403`, `404` — come in one shape, `ProblemDetail` (`title`, `status`, `detail`; validation adds `fields`), so the client never parses a different JSON in every place. Note: `401` and `403` do not become ProblemDetail on their own; they need special handlers in the security chain, shown in the code below.

Small example: `POST /cards` without a token is `401`, the same POST with Meera's token is `201` with `Location: /cards/1`, and `DELETE` with Ravi's MEMBER token is `403`.

## How it works

### Dependencies

The course runs Boot 4.2.0; the interview baseline is 3.x. Security has two starters: one for the filter chain, one for decoding JWTs. The full pom is below, ready to copy and paste; the parent supplies versions, so starters carry no version.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>4.2.0</version>   <!-- course version; interview baseline 3.x -->
    <relativePath/>
  </parent>
  <groupId>dev.learn</groupId>
  <artifactId>library-service</artifactId>
  <version>0.0.1-SNAPSHOT</version>
  <properties><java.version>21</java.version></properties>
  <dependencies>
    <dependency><groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-webmvc</artifactId></dependency>
    <dependency><groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-data-jpa</artifactId></dependency>
    <dependency><groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-validation</artifactId></dependency>
    <dependency><groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-security</artifactId></dependency>
    <dependency><groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-security-oauth2-resource-server</artifactId></dependency>
    <dependency><groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-actuator</artifactId></dependency>
    <dependency><groupId>org.postgresql</groupId>
      <artifactId>postgresql</artifactId><scope>runtime</scope></dependency>
    <dependency><groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-webmvc-test</artifactId><scope>test</scope></dependency>
    <dependency><groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-data-jpa-test</artifactId><scope>test</scope></dependency>
    <dependency><groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-security-test</artifactId><scope>test</scope></dependency>
  </dependencies>
  <build><plugins><plugin>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-maven-plugin</artifactId>
  </plugin></plugins></build>
</project>
```

Some names differ in Boot 3.x, not all of them. It is wrong to say only the web name changed: the JWT starter and the test starters changed too. A pom with a wrong name fails in Maven:

| Job | Boot 4.2.0 (course) | Boot 3.x (interview) |
| --- | --- | --- |
| Web | `spring-boot-starter-webmvc` | `spring-boot-starter-web` |
| JWT resource server | `spring-boot-starter-security-oauth2-resource-server` | `spring-boot-starter-oauth2-resource-server` |
| Test | `spring-boot-starter-webmvc-test`, `-data-jpa-test`, `-security-test` | `spring-boot-starter-test` + `org.springframework.security:spring-security-test` |
| Security, JPA, validation, actuator | `spring-boot-starter-security`, `-data-jpa`, `-validation`, `-actuator` | same names |

### Entity, DTO and repository

The entity is the table row; the DTO is the small object that crosses the API, as in chapter 22. Only `jakarta.*` is used, never the old `javax.*`. `CardForm` carries validation: the name must not be blank and the fee must not be negative.

```java
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PositiveOrZero;
import org.springframework.data.jpa.repository.JpaRepository;

@Entity
class Card {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private int fee;
    protected Card() {}
    Card(String name, int fee) { this.name = name; this.fee = fee; }
    void update(String name, int fee) { this.name = name; this.fee = fee; }
    Long getId() { return id; }
    String getName() { return name; }
    int getFee() { return fee; }
}

interface CardRepo extends JpaRepository<Card, Long> {}

record CardForm(@NotBlank String name, @PositiveOrZero int fee) {}
record CardView(Long id, String name, int fee) {
    static CardView of(Card c) { return new CardView(c.getId(), c.getName(), c.getFee()); }
}
record PageView(java.util.List<CardView> content, int page, int size,
                long totalElements, int totalPages) {}
class CardMissing extends RuntimeException {
    CardMissing(Long id) { super("card " + id + " not found"); }
}
```

### Service: full CRUD

The list takes a `Pageable`, which holds page number, size and sort. The reply carries the total count with the list, or the client cannot know whether a next page exists. Update is `@Transactional`, and changing the entity writes to the database through dirty checking, as in chapter 21; no separate `save` is needed.

```java
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
class CardService {
    private final CardRepo repo;
    CardService(CardRepo repo) { this.repo = repo; }

    CardView create(CardForm form) {
        return CardView.of(repo.save(new Card(form.name(), form.fee())));
    }
    PageView list(Pageable pageable) {
        Page<Card> page = repo.findAll(pageable);
        return new PageView(page.getContent().stream().map(CardView::of).toList(),
            page.getNumber(), page.getSize(), page.getTotalElements(), page.getTotalPages());
    }
    CardView one(Long id) {
        return CardView.of(repo.findById(id).orElseThrow(() -> new CardMissing(id)));
    }
    @Transactional
    CardView update(Long id, CardForm form) {
        Card card = repo.findById(id).orElseThrow(() -> new CardMissing(id));
        card.update(form.name(), form.fee());   // dirty checking writes it
        return CardView.of(card);
    }
    void delete(Long id) {
        if (!repo.existsById(id)) throw new CardMissing(id);
        repo.deleteById(id);
    }
}
```

### Controller: status and Location

Create returns `201` with a `Location` header holding the new row's URL. That is the chapter 11 rule: `201` means created, and `Location` says where. Delete returns `204`: done, and the body is empty.

```java
import jakarta.validation.Valid;
import java.net.URI;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/cards")
class CardApi {
    private final CardService service;
    CardApi(CardService service) { this.service = service; }

    @PostMapping
    ResponseEntity<CardView> create(@Valid @RequestBody CardForm form) {
        CardView made = service.create(form);
        return ResponseEntity.created(URI.create("/cards/" + made.id())).body(made);
    }
    @GetMapping
    PageView list(Pageable pageable) { return service.list(pageable); }

    @GetMapping("/{id}")
    CardView one(@PathVariable Long id) { return service.one(id); }

    @PutMapping("/{id}")
    CardView update(@PathVariable Long id, @Valid @RequestBody CardForm form) {
        return service.update(id, form);
    }
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")          // MEMBER gets 403 here
    ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();   // 204
    }
}
```

### Security: exp, roles, BCrypt, secret from env

This part matters most. Four rules. One, the signing secret comes from the `library.jwt-secret` property, which chapter 27's Compose fills from the `LIBRARY_JWT_SECRET` environment variable. There is no secret string in code, and a secret shorter than 32 bytes stops the app from starting. Two, passwords are kept as BCrypt hashes: at login, `passwords.matches` compares against the hash, and the plain password is stored nowhere. Three, the token has both `issuedAt` and `expiresAt`; after 15 minutes the decoder rejects it and the answer is `401`. That rejection happens in the Bearer filter, before authorization, so it is `401` even on `permitAll` endpoints like `GET /cards`, `/login` and health if the expired (or invalid) token is sent; `permitAll` only lets the no-token request through. Four, the token's `roles` claim becomes a `ROLE_ADMIN` or `ROLE_MEMBER` authority, and `@PreAuthorize` keeps delete for ADMIN only.

```yaml
# application.yml - values come from chapter 27 Compose environment
library:
  jwt-secret: ${LIBRARY_JWT_SECRET}
  meera-password: ${MEERA_PASSWORD}
  ravi-password: ${RAVI_PASSWORD}
```

```java
import com.nimbusds.jose.jwk.source.ImmutableSecret;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.List;
import java.util.Map;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.http.ProblemDetail;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter;
import org.springframework.security.oauth2.server.resource.authentication.JwtGrantedAuthoritiesConverter;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.access.AccessDeniedHandler;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.http.ResponseEntity;

record LoginForm(String name, String password) {}
record AppUser(String name, String passwordHash, List<String> roles) {}

@Configuration
@EnableMethodSecurity          // switches on @PreAuthorize
class SecurityConfig {
    @Bean PasswordEncoder passwordEncoder() { return new BCryptPasswordEncoder(); }

    @Bean SecretKey jwtKey(@Value("${library.jwt-secret}") String secret) {
        byte[] bytes = secret.getBytes(StandardCharsets.UTF_8);
        if (bytes.length < 32) throw new IllegalStateException("jwt secret too short");
        return new SecretKeySpec(bytes, "HmacSHA256");
    }
    @Bean JwtEncoder jwtEncoder(SecretKey key) {
        return new NimbusJwtEncoder(new ImmutableSecret<>(key));
    }
    @Bean JwtDecoder jwtDecoder(SecretKey key) {
        return NimbusJwtDecoder.withSecretKey(key).macAlgorithm(MacAlgorithm.HS256).build();
    }
    @Bean JwtAuthenticationConverter jwtConverter() {
        JwtGrantedAuthoritiesConverter roles = new JwtGrantedAuthoritiesConverter();
        roles.setAuthoritiesClaimName("roles");   // read our roles claim
        roles.setAuthorityPrefix("ROLE_");        // ADMIN -> ROLE_ADMIN
        JwtAuthenticationConverter converter = new JwtAuthenticationConverter();
        converter.setJwtGrantedAuthoritiesConverter(roles);
        return converter;
    }
    @Bean SecurityFilterChain chain(HttpSecurity http, JwtAuthenticationConverter converter)
            throws Exception {
        return http
            .csrf(AbstractHttpConfigurer::disable)
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/login", "/actuator/health").permitAll()
                .requestMatchers(HttpMethod.GET, "/cards/**").permitAll()
                .anyRequest().authenticated())
            // 401/403 happen in the filter chain, before any controller,
            // so @RestControllerAdvice never sees them. Without these two
            // handlers their body is empty, not ProblemDetail.
            .exceptionHandling(ex -> ex
                .authenticationEntryPoint(problemEntryPoint())
                .accessDeniedHandler(problemDeniedHandler()))
            .oauth2ResourceServer(oauth -> oauth
                .jwt(jwt -> jwt.jwtAuthenticationConverter(converter))
                .authenticationEntryPoint(problemEntryPoint()))
            .build();
    }

    // 401: no token on a protected endpoint, or a bad/expired token on
    // ANY endpoint - the Bearer filter runs before the permitAll check.
    private AuthenticationEntryPoint problemEntryPoint() {
        return (request, response, ex) -> writeProblem(response, 401,
            "Unauthorized", "token is missing, invalid or expired");
    }
    // 403: token is fine, the role is too small (MEMBER deleting).
    private AccessDeniedHandler problemDeniedHandler() {
        return (request, response, ex) -> writeProblem(response, 403,
            "Forbidden", "your role does not allow this");
    }
    private void writeProblem(HttpServletResponse response, int status,
                              String title, String detail) throws IOException {
        // Boot 4 advice ProblemDetail omits the default type field, so this
        // hand-written body must omit it too: exactly title/status/detail,
        // the same fields the advice emits for 400/404.
        response.setStatus(status);
        response.setContentType(MediaType.APPLICATION_PROBLEM_JSON_VALUE);
        response.getWriter().write("{\"title\":\"" + title
            + "\",\"status\":" + status + ",\"detail\":\"" + detail + "\"}");
    }
}

@RestController
class AuthApi {
    private final JwtEncoder encoder;
    private final PasswordEncoder passwords;
    private final Map<String, AppUser> users;

    AuthApi(JwtEncoder encoder, PasswordEncoder passwords,
            @Value("${library.meera-password}") String meeraPassword,
            @Value("${library.ravi-password}") String raviPassword) {
        this.encoder = encoder;
        this.passwords = passwords;
        // Passwords arrive from the environment and are stored only as
        // BCrypt hashes. A real app keeps users in a database table.
        this.users = Map.of(
            "meera", new AppUser("meera", passwords.encode(meeraPassword), List.of("ADMIN")),
            "ravi",  new AppUser("ravi",  passwords.encode(raviPassword),  List.of("MEMBER")));
    }

    @PostMapping("/login")
    ResponseEntity<?> login(@RequestBody LoginForm form) {
        AppUser user = users.get(form.name());
        if (user == null || !passwords.matches(form.password(), user.passwordHash())) {
            // Same ProblemDetail shape as every other error in this API.
            ProblemDetail problem = ProblemDetail.forStatusAndDetail(
                org.springframework.http.HttpStatus.UNAUTHORIZED,
                "name or password is wrong");
            problem.setTitle("Unauthorized");
            return ResponseEntity.status(401)
                .contentType(MediaType.APPLICATION_PROBLEM_JSON).body(problem);
        }
        Instant now = Instant.now();
        JwtClaimsSet claims = JwtClaimsSet.builder()
            .subject(user.name())
            .issuedAt(now)
            .expiresAt(now.plus(15, ChronoUnit.MINUTES))  // exp claim: token dies
            .claim("roles", user.roles())
            .build();
        String token = encoder.encode(JwtEncoderParameters.from(
            JwsHeader.with(MacAlgorithm.HS256).build(), claims)).getTokenValue();
        return ResponseEntity.ok(token);
    }
}
```

The `401` versus `403` difference shows here. No token on a protected endpoint, or an expired one anywhere, is `401`: identity is not established. A valid token with too small a role is `403`: identity is established, permission is not. That is why Ravi's delete is `403`. Careful: `permitAll` does not ignore a bad token. `GET /cards` with no token is `200`, but the same GET with an expired token sent is `401`, because the Bearer filter authenticates a presented token before authorization decides `permitAll`; the client must drop the expired token or log in again. Both bodies are `ProblemDetail` with the same fields (`title`, `status`, `detail`, no `type` on Boot 4), but only because `problemEntryPoint` and `problemDeniedHandler` are wired into the chain. A wrong password at login returns the same shape too.

There are two users here and their passwords come from the environment. In a real app, users live in a database table with the hash stored there. There is no refresh token in this chapter: when the token expires, log in again. That is the scope.

### Errors: ProblemDetail

This API's four errors have one shape: `title`, `status`, `detail` — no `type` field. On Boot 4.2.0 the advice's `ProblemDetail` omits the default `type`, so the hand-written `401`/`403` handlers must omit it too; adding it by hand would make their shape different from `400`/`404`. (Boot 3.x interview baseline: the advice body also carried the default `type` field.) A validation error also carries `fields`, so the client can say which field is wrong. The content type is `application/problem+json`.

But the truth is: that shape does not happen on its own, and it comes from two places. `400` and `404` are errors that reached the controller, caught by the `@RestControllerAdvice` below. `401` and `403` are made in the security filter chain, before the controller, so the advice never sees them. Without handlers their body is empty, not ProblemDetail. That is why `SecurityConfig` above has an `AuthenticationEntryPoint` (for 401) and an `AccessDeniedHandler` (for 403) writing exactly the same fields (`title`/`status`/`detail`, no `type`) by hand. Only the two places together put all four errors in one shape.

```java
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ProblemDetail;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
class ApiErrors {
    @ExceptionHandler(CardMissing.class)
    ResponseEntity<ProblemDetail> missing(CardMissing ex) {
        ProblemDetail problem = ProblemDetail.forStatusAndDetail(
            HttpStatus.NOT_FOUND, ex.getMessage());
        problem.setTitle("Card not found");
        return ResponseEntity.status(404)
            .contentType(MediaType.APPLICATION_PROBLEM_JSON).body(problem);
    }
    @ExceptionHandler(MethodArgumentNotValidException.class)
    ResponseEntity<ProblemDetail> invalid(MethodArgumentNotValidException ex) {
        ProblemDetail problem = ProblemDetail.forStatusAndDetail(
            HttpStatus.BAD_REQUEST, "request body is invalid");
        problem.setTitle("Validation failed");
        Map<String, String> fields = new java.util.HashMap<>();
        ex.getBindingResult().getFieldErrors()
            .forEach(e -> fields.put(e.getField(), e.getDefaultMessage()));
        problem.setProperty("fields", fields);
        return ResponseEntity.status(400)
            .contentType(MediaType.APPLICATION_PROBLEM_JSON).body(problem);
    }
}
```

| Call | Token | Role | Answer |
| --- | --- | --- | --- |
| `GET /cards`, `GET /cards/1` | none, or a valid one | anyone | `200`, a page or one card; an expired/invalid token sent gets `401` (Bearer filter runs before `permitAll`) |
| `POST /cards`, `PUT /cards/1` | needed | MEMBER or ADMIN | `201` plus `Location`, or `200` |
| `DELETE /cards/1` | needed | ADMIN only | `204`; MEMBER gets `403` ProblemDetail (from the denied handler) |
| Any write without a token, or any request with an expired/invalid token (even `permitAll` GET) | missing / expired / invalid | - | `401`, ProblemDetail (from the entry point) |
| Blank name, missing id | valid token | anyone | `400` or `404`, ProblemDetail |

Which one? Keeping reads open is this sample's choice, not a universal rule. Open means no token is required, not that a bad token is ignored: a presented expired/invalid token still gets `401` on a `permitAll` read. If a real library wants private reads, make `GET` `authenticated` and nothing else changes.

## Example

The app runs from chapter 27's Compose. The passwords are the ones in your `.env`, so the demo reads them from variables instead of printing them here. The token is not printed either; it stays in a variable.

```bash
# app running from chapter 27 Compose; passwords come from your .env
$ curl -s -o /dev/null -w "%{http_code}\n" -X POST localhost:8080/cards \
    -H 'Content-Type: application/json' -d '{"name":"Meera","fee":40}'
401
$ curl -s -X POST localhost:8080/cards \
    -H 'Content-Type: application/json' -d '{"name":"Meera","fee":40}'
{"title":"Unauthorized","status":401,"detail":"token is missing, invalid or expired"}

$ TOKEN=$(curl -s -X POST localhost:8080/login \
    -H 'Content-Type: application/json' \
    -d "{\"name\":\"meera\",\"password\":\"$MEERA_PASSWORD\"}")

$ curl -si -X POST localhost:8080/cards -H "Authorization: Bearer $TOKEN" \
    -H 'Content-Type: application/json' -d '{"name":"Meera","fee":40}' | head -4
HTTP/1.1 201
Location: /cards/1
Content-Type: application/json
{"id":1,"name":"Meera","fee":40}

$ curl -s "localhost:8080/cards?page=0&size=2&sort=id,asc"
{"content":[{"id":1,"name":"Meera","fee":40}],"page":0,"size":2,"totalElements":1,"totalPages":1}

$ curl -s -X PUT localhost:8080/cards/1 -H "Authorization: Bearer $TOKEN" \
    -H 'Content-Type: application/json' -d '{"name":"Meera","fee":55}'
{"id":1,"name":"Meera","fee":55}

$ RAVI=$(curl -s -X POST localhost:8080/login -H 'Content-Type: application/json' \
    -d "{\"name\":\"ravi\",\"password\":\"$RAVI_PASSWORD\"}")
$ curl -s -o /dev/null -w "%{http_code}\n" -X DELETE localhost:8080/cards/1 \
    -H "Authorization: Bearer $RAVI"
403
$ curl -s -X DELETE localhost:8080/cards/1 -H "Authorization: Bearer $RAVI"
{"title":"Forbidden","status":403,"detail":"your role does not allow this"}

$ curl -s -o /dev/null -w "%{http_code}\n" -X DELETE localhost:8080/cards/1 \
    -H "Authorization: Bearer $TOKEN"
204
$ curl -s localhost:8080/cards/1
{"title":"Card not found","status":404,"detail":"card 1 not found"}

$ curl -s -X POST localhost:8080/cards -H "Authorization: Bearer $TOKEN" \
    -H 'Content-Type: application/json' -d '{"name":"","fee":40}'
{"title":"Validation failed","status":400,"detail":"request body is invalid","fields":{"name":"must not be blank"}}
```

Line by line: the first POST without a token is `401`, never reaches the controller, and its body is the entry point's ProblemDetail, not empty. After login, create is `201` and `Location: /cards/1` is the new row's address. The list carries its page information. PUT moves the fee from 40 to 55. Ravi can log in, but his delete is a `403` ProblemDetail because he is a MEMBER. Meera is ADMIN, so her delete is `204`. After that, GET on the same id is a `404` ProblemDetail, and a blank name is a `400` ProblemDetail with `name` inside `fields`. All four error bodies shown carry the same fields — `title`, `status`, `detail`, no `type` (the `400` adds `fields`) — matching the Boot 4 advice shape.

Two small plain-Java programs model two calculations from this service: the 15-minute token expiry and the pagination page math. They do not run Spring or a JWT library; the real proof is the curl flow above. Guess: `true` then `false`, then `3` and `5`.

```java TokenExpiry.java run
package dev.learn.library;

import java.time.Instant;
import java.time.temporal.ChronoUnit;

public class TokenExpiry {
    public static void main(String[] args) {
        // Fixed clock so output never changes: a real decoder compares the
        // exp claim with the current time and rejects the token after it.
        Instant issuedAt = Instant.parse("2026-01-01T10:00:00Z");
        Instant expiresAt = issuedAt.plus(15, ChronoUnit.MINUTES);
        System.out.println(issuedAt.plus(10, ChronoUnit.MINUTES).isBefore(expiresAt));
        System.out.println(issuedAt.plus(16, ChronoUnit.MINUTES).isBefore(expiresAt));
    }
}
```

**Expected output**

```output
true
false
```

```java PaginationMath.java run
package dev.learn.library;

public class PaginationMath {
    public static void main(String[] args) {
        // Page numbers start at 0, so page 2 is the third page of 10.
        int totalElements = 25;
        int size = 10;
        int page = 2;
        int totalPages = (totalElements + size - 1) / size;
        int itemsOnPage = Math.min(size, totalElements - page * size);
        System.out.println(totalPages);
        System.out.println(itemsOnPage);
    }
}
```

**Expected output**

```output
3
5
```

Try it yourself, new input: the token was made at 10:00. At 10:16 the same token is sent to `POST /cards` and to `GET /cards`. What does each return?

:::answer
Both return a `401` ProblemDetail. The token's `exp` claim is 15 minutes out, and the Bearer filter rejects an expired token — even when the signature is right — before authorization is checked, so `permitAll` on GET does not save it; the entry point writes that shape. `permitAll` only helps the no-token case: the same GET with no token at all returns `200`. So the client must drop the expired token for reads, and log in again for a new token to POST. That is why a stolen token does not work forever.
:::

## Common mistakes

- Making a token without `exp` — a token with no expiry keeps working forever if stolen — or storing passwords as plain text or comparing with `equals`, and writing the signing secret in code. Keep a BCrypt hash and check with `matches`; the secret must come from the environment, and a short secret must stop the app.
- Returning only `200` on create and forgetting `Location`, or sending the whole table in a list without pagination. The right answer is `201` plus the new row's URL; for a list, take a `Pageable` and send the total count with it.
- Treating `401` and `403` as one thing, or expecting `@RestControllerAdvice` to give them a ProblemDetail body. No identity is `401`; no permission is `403`. They are made in the filter chain and never reach the advice, so you must add an `AuthenticationEntryPoint` and an `AccessDeniedHandler`, or the body is empty.
- Thinking `permitAll` ignores an expired or invalid token. It does not: the Bearer filter rejects a presented bad token with `401` before authorization, even on `permitAll` endpoints. `permitAll` only covers sending no token.
- Hand-writing a `type` field into the `401`/`403` body on Boot 4. The advice `ProblemDetail` omits the default `type` there, so the hand-written body must emit exactly `title`/`status`/`detail`, or the four errors stop being one shape.
- Pasting Boot 4 starter names into a Boot 3 pom, or the reverse. `spring-boot-starter-security-oauth2-resource-server` is the Boot 4 name; in Boot 3 it is `spring-boot-starter-oauth2-resource-server`, and the web and test starter names differ too.

## Summary

- **CRUD.** Create `201` plus `Location`, list with pagination, update by PUT, delete `204`.
- **Token.** A 15-minute JWT with an `exp` claim, secret from the environment, short secrets rejected. An expired/invalid token sent even to a `permitAll` endpoint gets `401` (Bearer filter runs before authorization); `permitAll` only covers sending no token.
- **Password.** BCrypt hash, checked with `matches`, plain password stored nowhere.
- **Roles.** Authority from the `roles` claim, `@PreAuthorize` keeps delete for ADMIN, MEMBER gets `403`.
- **Errors.** All four errors `400`/`401`/`403`/`404` in one `ProblemDetail` shape — same fields `title`/`status`/`detail`, no `type` on Boot 4, validation adds `fields`: `400`/`404` from the advice, `401`/`403` from the security handlers writing identical fields.

Next and last, chapter 29 is microservices: what happens to calls, retries and data when one service becomes many.

## Practice

1. New input: add a third user `sana` with the MEMBER role, password from the environment. What does her token get on `PUT /cards/2` and on `DELETE /cards/2`?

:::answer
PUT works and returns `200`, because update only needs an authenticated user. DELETE returns a `403` ProblemDetail, because `@PreAuthorize` allows only ADMIN and the denied handler writes that shape. Sana goes into the users map with a BCrypt hash, and her password comes from an env variable.
:::

2. New input: the list has 25 cards and the client asks `GET /cards?page=2&size=10`. How many cards are in `content`, and what is `totalPages`?

:::answer
Page counting starts at 0, so page 2 is the third page. The first two pages took 20 cards, so this page has the remaining 5. `totalElements` is 25 and `totalPages` is 3.
:::

## Interview Q&A

:::qa
Why is the exp claim necessary in a JWT?
---
A token without `exp` has no expiry, and a stolen one keeps working forever. Our token sets `expiresAt` 15 minutes out, and after that the Bearer filter rejects it with `401` before authorization — even on a `permitAll` endpoint if the expired token is sent; `permitAll` only lets a request with no token through. A short-lived token is a safer token.
:::

:::qa
How do you store passwords?
---
I never store a password as plain text; I store a BCrypt hash. At login, `passwords.matches` compares the given password against that hash. Even if the database leaks, the real password is not in it.
:::

:::qa
What is the difference between 401 and 403?
---
`401` means identity is not established: the token is missing, wrong or expired. `403` means identity is established but permission is not, like a MEMBER deleting. In our service, POST without a token is `401`, an expired token sent even to a `permitAll` GET is also `401` because the Bearer filter runs before authorization, and Ravi's delete is `403`. Both bodies are ProblemDetail with the same fields as the advice errors (`title`/`status`/`detail`, no `type` on Boot 4), but not from the advice: they are made in the filter chain, so we added an `AuthenticationEntryPoint` and an `AccessDeniedHandler` writing exactly those fields.
:::

:::qa
Why send Location with 201 on create?
---
`201` says a new row was created, and the `Location` header gives that row's URL, like `/cards/1`. The client does not have to dig the id out of the body; it can GET that URL directly. That is the standard REST contract.
:::

:::qa
Which starter names differ between Boot 3 and Boot 4?
---
Three names changed. Web: `spring-boot-starter-webmvc` in Boot 4, `spring-boot-starter-web` in Boot 3. JWT resource server: `spring-boot-starter-security-oauth2-resource-server` in Boot 4, `spring-boot-starter-oauth2-resource-server` in Boot 3. Test: Boot 4 splits the test starters, Boot 3 had one `spring-boot-starter-test`. The security, JPA, validation and actuator names are the same in both.
:::
