---
title: Security and JWT
slug: security-jwt
section: spring
description: Hand-rolled JWT authentication with BCrypt, UserDetailsService, exp claims, refresh rotation, @PreAuthorize 403, CORS, and OAuth2 comparison.
tags: [security, jwt, bcrypt, authentication, authorization]
template: concept
code: java
---

## Why it matters

Right now, an open API lets any caller overwrite any row. Before modifying data, the server must verify **who you are** (authentication) and **what you are allowed to do** (authorization).

Interviewers expect you to separate authentication from authorization, hash passwords with `BCryptPasswordEncoder`, set short `exp` lifetimes on JWTs, rotate refresh tokens, enforce roles with `@PreAuthorize` (`403`), configure CORS, and know when to use OAuth2 instead of hand-rolled JWT login.

Where you'll see this in a real job: a user logs in against a `UserDetailsService` backed by a repository, receives a 15-minute access JWT plus a refresh token, and sends the bearer token on every request. Here, `JwtMiss` demonstrates three `401` rejections (missing token, wrong `BCrypt` password, and expired JWT), while `JwtPass` demonstrates `200` login, `200` `/desk`, `403` on an admin-only route, and `200` refresh rotation.

## Definition

Think of an airport: showing your passport at security proves **who you are** (authentication—both at login and when the server verifies your JWT signature and `exp`). Showing your boarding pass at the lounge door proves **what you are allowed to enter** (authorization—checking `ROLE_ADMIN` vs `ROLE_USER`).

A JWT (JSON Web Token) is a signed, time-limited token the client sends in `Authorization: Bearer <token>` so stateless servers can authenticate each request without storing server-side sessions.

## How it works

### Dependency setup: Boot 4.2.0 vs Boot 3.x

Both Boot 4.2.0 and Boot 3.x use `spring-boot-starter-security` and `spring-boot-starter-oauth2-resource-server` (for `JwtEncoder`/`JwtDecoder`). Boot 4.2.0 pairs them with `spring-boot-starter-webmvc`, while Boot 3.x uses `spring-boot-starter-web` (both use `SecurityFilterChain` beans and `jakarta.servlet.*`).

```xml
<!-- Spring Boot 4.2.0 (Boot 3.x uses spring-boot-starter-web instead of webmvc) -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc</artifactId>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security</artifactId>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-oauth2-resource-server</artifactId>
</dependency>
```

### Authentication vs authorization (and `BCrypt` + `UserDetailsService`)

- **Authentication (`401 Unauthorized`):** Proving identity. At `/login`, `UserDetailsService` loads the user from your repository and `BCryptPasswordEncoder.matches(raw, hash)` verifies the password—never compare plaintext passwords with `.equals()`. On subsequent requests, `oauth2ResourceServer` verifies the JWT's cryptographic signature and `exp` timestamp. Signature verification is **authentication**, not authorization.
- **Authorization (`403 Forbidden`):** Checking permissions *after* authentication succeeds. With `@EnableMethodSecurity`, `@PreAuthorize("hasRole('ADMIN')")` blocks an authenticated `ROLE_USER` with `403`, not `401`.

### Access tokens (`iat`, `exp`), refresh rotation, secret config, and CORS

Keep access tokens short-lived (e.g., 15 minutes via `iat` and `exp`) because a stateless JWT cannot be revoked before it expires. Pair it with a stateful refresh token stored server-side: on `POST /refresh`, validate and **revoke** the old refresh token, then issue a fresh access + refresh pair (rotation). On `POST /logout`, revoke the refresh token.

Never hardcode the signing key in source code—load it from configuration/environment (`jwt.secret=${JWT_SECRET}`). For browser clients on another origin, configure a `CorsConfigurationSource` bean with explicit `allowedOrigins` and `.cors(Customizer.withDefaults())`, while disabling CSRF only for stateless bearer-token APIs.

### Hand-rolled JWT vs OAuth2 Authorization Code flow

This chapter implements **hand-rolled first-party JWT login**—NOT OAuth2. In **OAuth2 Authorization Code + PKCE**, the app redirects the browser to an Authorization Server (Keycloak, Auth0, Google) `/authorize` endpoint, the user logs in and consents, the server returns an authorization `code`, and the backend exchanges that code at `/token` for an access/ID token.

Use **OAuth2/OIDC** when you need SSO across multiple apps, third-party logins ("Sign in with Google"), or centralized identity management. Use **hand-rolled JWT** only for simple single-app username/password APIs.

| | Session | Hand-rolled JWT | OAuth2 / OIDC |
| --- | --- | --- | --- |
| Identity verified by | Server `HttpSession` cookie | Local `/login` + `BCrypt` + JWT | External Authorization Server (`/authorize`, `/token`) |
| Stateless across nodes | Needs shared session store | Yes (signature + `exp` check) | Yes (JWKS public keys) |
| Revocation | Immediate (delete session) | Short `exp` + refresh token store | Short `exp` + IdP revocation |
| Best for | Server-rendered browser apps | Simple first-party REST APIs | SSO, third-party login, enterprise apps |

## Example

First, `JwtMiss` shows three `401` rejections: missing token, wrong `BCrypt` password, and an **expired** JWT (`exp` in the past). Second, `JwtPass` logs in as `Meera` (`ROLE_USER`), reads `/desk` (`200`), hits an admin-only `DELETE /desk/1` (`403`), and rotates the refresh token (`200`).

```java JwtMiss.java run
package dev.learn.library;

import com.nimbusds.jose.jwk.source.ImmutableSecret;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Map;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.http.ResponseEntity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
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
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

record LoginReq(String name, String password) {}

@RestController
class MissAuthController {
    private final UserDetailsService users;
    private final PasswordEncoder encoder;
    private final JwtEncoder jwtEncoder;

    MissAuthController(UserDetailsService users, PasswordEncoder encoder, JwtEncoder jwtEncoder) {
        this.users = users; this.encoder = encoder; this.jwtEncoder = jwtEncoder;
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody LoginReq body) {
        try {
            var user = users.loadUserByUsername(body.name());
            if (!encoder.matches(body.password(), user.getPassword())) return ResponseEntity.status(401).build();
            Instant now = Instant.now();
            JwtClaimsSet claims = JwtClaimsSet.builder()
                .subject(user.getUsername())
                .issuedAt(now)
                .expiresAt(now.plusSeconds(900))
                .build();
            return ResponseEntity.ok(jwtEncoder.encode(JwtEncoderParameters.from(JwsHeader.with(MacAlgorithm.HS256).build(), claims)).getTokenValue());
        } catch (UsernameNotFoundException ex) {
            return ResponseEntity.status(401).build();
        }
    }

    @GetMapping("/desk")
    public String desk() { return "ok"; }
}

@SpringBootApplication
public class JwtMiss {
    @Bean PasswordEncoder passwordEncoder() { return new BCryptPasswordEncoder(); }
    @Bean UserDetailsService users(PasswordEncoder enc) {
        var repo = Map.of("Meera", enc.encode("desk-40"));
        return name -> {
            String hash = repo.get(name);
            if (hash == null) throw new UsernameNotFoundException(name);
            return User.withUsername(name).password(hash).roles("USER").build();
        };
    }
    @Bean SecretKey jwtKey(@Value("${jwt.secret}") String secret) {
        return new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256");
    }
    @Bean JwtEncoder jwtEncoder(SecretKey key) { return new NimbusJwtEncoder(new ImmutableSecret<>(key)); }
    @Bean JwtDecoder jwtDecoder(SecretKey key) { return NimbusJwtDecoder.withSecretKey(key).macAlgorithm(MacAlgorithm.HS256).build(); }
    @Bean SecurityFilterChain chain(HttpSecurity http) throws Exception {
        return http.csrf(AbstractHttpConfigurer::disable)
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(a -> a.requestMatchers("/login").permitAll().anyRequest().authenticated())
            .oauth2ResourceServer(o -> o.jwt(j -> {}))
            .build();
    }

    public static void main(String[] args) throws Exception {
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("jwt.secret", System.getenv().getOrDefault("JWT_SECRET", "library-desk-sample-key-32bytes!"));
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:jwtmiss;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        try (var ctx = SpringApplication.run(JwtMiss.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpClient http = HttpClient.newHttpClient();
            // 1. Missing token -> 401
            System.out.println(http.send(HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/desk")).build(), HttpResponse.BodyHandlers.ofString()).statusCode());
            // 2. Wrong BCrypt password -> 401
            HttpRequest badLogin = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/login"))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString("{\"name\":\"Meera\",\"password\":\"nope\"}")).build();
            System.out.println(http.send(badLogin, HttpResponse.BodyHandlers.ofString()).statusCode());
            // 3. Expired JWT (exp in the past) -> 401
            Instant past = Instant.now().minusSeconds(120);
            JwtEncoder enc = ctx.getBean(JwtEncoder.class);
            String expired = enc.encode(JwtEncoderParameters.from(JwsHeader.with(MacAlgorithm.HS256).build(),
                JwtClaimsSet.builder().subject("Meera").issuedAt(past.minusSeconds(900)).expiresAt(past).build())).getTokenValue();
            HttpRequest expReq = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/desk"))
                .header("Authorization", "Bearer " + expired).build();
            System.out.println(http.send(expReq, HttpResponse.BodyHandlers.ofString()).statusCode());
        }
    }
}
```

**Expected output**

```output
401
401
401
```

```java JwtPass.java run
package dev.learn.library;

import com.nimbusds.jose.jwk.source.ImmutableSecret;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter;
import org.springframework.security.oauth2.server.resource.authentication.JwtGrantedAuthoritiesConverter;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

record PassLogin(String name, String password) {}
record TokenPair(String accessToken, String refreshToken) {}

@RestController
class PassAuthController {
    private final UserDetailsService users;
    private final PasswordEncoder encoder;
    private final JwtEncoder jwtEncoder;
    private final Map<String, String> refreshStore = new ConcurrentHashMap<>();

    PassAuthController(UserDetailsService users, PasswordEncoder encoder, JwtEncoder jwtEncoder) {
        this.users = users; this.encoder = encoder; this.jwtEncoder = jwtEncoder;
    }

    @PostMapping("/login")
    public ResponseEntity<TokenPair> login(@RequestBody PassLogin body) {
        var user = users.loadUserByUsername(body.name());
        if (!encoder.matches(body.password(), user.getPassword())) return ResponseEntity.status(401).build();
        List<String> roles = user.getAuthorities().stream().map(GrantedAuthority::getAuthority).toList();
        return ResponseEntity.ok(issuePair(user.getUsername(), roles));
    }

    @PostMapping("/refresh")
    public ResponseEntity<TokenPair> refresh(@RequestBody Map<String, String> body) {
        String oldToken = body.get("refreshToken");
        String username = oldToken == null ? null : refreshStore.remove(oldToken);
        if (username == null) return ResponseEntity.status(401).build();
        var user = users.loadUserByUsername(username);
        List<String> roles = user.getAuthorities().stream().map(GrantedAuthority::getAuthority).toList();
        return ResponseEntity.ok(issuePair(username, roles));
    }

    private TokenPair issuePair(String username, List<String> roles) {
        Instant now = Instant.now();
        JwtClaimsSet claims = JwtClaimsSet.builder()
            .subject(username).issuedAt(now).expiresAt(now.plusSeconds(900)).claim("roles", roles).build();
        String access = jwtEncoder.encode(JwtEncoderParameters.from(JwsHeader.with(MacAlgorithm.HS256).build(), claims)).getTokenValue();
        String refresh = UUID.randomUUID().toString();
        refreshStore.put(refresh, username);
        return new TokenPair(access, refresh);
    }

    @GetMapping("/desk")
    public String desk(@AuthenticationPrincipal Jwt jwt) { return jwt.getSubject(); }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/desk/{id}")
    public ResponseEntity<Void> deleteDesk(@PathVariable("id") Long id) { return ResponseEntity.noContent().build(); }
}

@SpringBootApplication
@EnableMethodSecurity
public class JwtPass {
    @Bean PasswordEncoder passwordEncoder() { return new BCryptPasswordEncoder(); }
    @Bean UserDetailsService users(PasswordEncoder enc) {
        var repo = Map.of("Meera", enc.encode("desk-40"));
        return name -> {
            String hash = repo.get(name);
            if (hash == null) throw new UsernameNotFoundException(name);
            return User.withUsername(name).password(hash).roles("USER").build();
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
        var conv = new JwtAuthenticationConverter();
        conv.setJwtGrantedAuthoritiesConverter(g);
        return conv;
    }
    @Bean CorsConfigurationSource corsConfigurationSource() {
        var cfg = new CorsConfiguration();
        cfg.setAllowedOrigins(List.of("https://app.example.com"));
        cfg.setAllowedMethods(List.of("GET", "POST", "DELETE"));
        cfg.setAllowedHeaders(List.of("Authorization", "Content-Type"));
        var src = new UrlBasedCorsConfigurationSource();
        src.registerCorsConfiguration("/**", cfg);
        return src;
    }
    @Bean SecurityFilterChain chain(HttpSecurity http) throws Exception {
        return http.cors(Customizer.withDefaults()).csrf(AbstractHttpConfigurer::disable)
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(a -> a.requestMatchers("/login", "/refresh").permitAll().anyRequest().authenticated())
            .oauth2ResourceServer(o -> o.jwt(j -> {}))
            .build();
    }

    public static void main(String[] args) throws Exception {
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("jwt.secret", System.getenv().getOrDefault("JWT_SECRET", "library-desk-sample-key-32bytes!"));
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:jwtpass;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        try (var ctx = SpringApplication.run(JwtPass.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpClient http = HttpClient.newHttpClient();
            HttpResponse<String> login = http.send(HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/login"))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString("{\"name\":\"Meera\",\"password\":\"desk-40\"}")).build(), HttpResponse.BodyHandlers.ofString());
            System.out.println(login.statusCode());
            String body = login.body();
            String access = body.split("\"accessToken\":\"")[1].split("\"")[0];
            String refresh = body.split("\"refreshToken\":\"")[1].split("\"")[0];
            HttpResponse<String> ok = http.send(HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/desk"))
                .header("Authorization", "Bearer " + access).build(), HttpResponse.BodyHandlers.ofString());
            System.out.println(ok.statusCode());
            System.out.println(ok.body());
            // ROLE_USER calling @PreAuthorize("hasRole('ADMIN')") -> 403 Forbidden
            HttpResponse<String> forbidden = http.send(HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/desk/1"))
                .header("Authorization", "Bearer " + access).DELETE().build(), HttpResponse.BodyHandlers.ofString());
            System.out.println(forbidden.statusCode());
            // Refresh rotation -> 200
            HttpResponse<String> rotated = http.send(HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/refresh"))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString("{\"refreshToken\":\"" + refresh + "\"}")).build(), HttpResponse.BodyHandlers.ofString());
            System.out.println(rotated.statusCode());
        }
    }
}
```

**Expected output**

```output
200
200
Meera
403
200
```

Try it yourself. Why does `DELETE /desk/1` in `JwtPass` return `403` instead of `401`?

:::answer
The bearer token has a valid signature and unexpired exp claim, so authentication succeeds as Meera with ROLE_USER. Authorization then checks @PreAuthorize("hasRole('ADMIN')") and rejects the request with 403 Forbidden.
:::

## Common mistakes

- Calling JWT signature verification "authorization"—signature and `exp` checks are **authentication** (`401`); role/permission checks like `@PreAuthorize` are **authorization** (`403`).
- Issuing JWTs with no `exp` claim—an unbounded token stays valid forever if leaked.
- Comparing passwords with plaintext `.equals()` instead of `BCryptPasswordEncoder.matches()`.
- Hardcoding the signing key in Java source instead of reading `${JWT_SECRET}` from environment/config.
- Reusing a refresh token without rotating and revoking the old one on `/refresh` and `/logout`.
- Confusing hand-rolled JWT login with OAuth2 Authorization Code flow.

## Summary

- **Authentication (`401`).** Verify credentials with `UserDetailsService` + `BCryptPasswordEncoder`, and verify JWT signature + `exp` on every request.
- **Authorization (`403`).** Enforce roles (`ROLE_ADMIN`, `ROLE_USER`) with `@EnableMethodSecurity` and `@PreAuthorize`.
- **Short-lived + refresh.** Set `iat` and `exp` (15 min) on access tokens; rotate and revoke refresh tokens on `/refresh` and `/logout`.
- **Config & CORS.** Load `${JWT_SECRET}` from environment config and define explicit `CorsConfigurationSource` rules.
- **OAuth2 vs hand-rolled.** Use OAuth2 Authorization Code + PKCE for SSO/third-party login; use hand-rolled JWT only for simple first-party APIs.

The next chapter opens Actuator health and structured logging—and shows how Boot 4 vs Boot 3 reports health details.

## Practice

1. If `Meera` sends the *old* refresh token a second time after `/refresh` has already rotated it, what status code does `JwtPass` return and why?

:::answer
401 Unauthorized. PassAuthController removes the old refresh token from refreshStore during rotation, so replaying it finds null and rejects the request.
:::

2. You are building a SaaS app that needs "Sign in with Google" and SSO across three microservices. Should you use hand-rolled JWT `/login` or OAuth2 Authorization Code + PKCE?

:::answer
OAuth2 Authorization Code + PKCE with an Identity Provider (or OIDC). Hand-rolled JWT only handles local username/password login and does not provide federated SSO or third-party consent flows.
:::

## Interview Q&A

:::qa
What is the difference between authentication (401) and authorization (403) in JWT security?
---
Authentication verifies who the caller is—either via BCrypt password matching at /login or by validating the JWT signature and exp claim on API calls. Failure returns 401. Authorization happens after authentication and checks what the caller can do (such as @PreAuthorize("hasRole('ADMIN')")). Failure returns 403.
:::

:::qa
Why must access JWTs be short-lived, and how do refresh tokens help?
---
Because stateless JWTs cannot be easily revoked before their exp timestamp, keeping them short-lived (e.g., 15 minutes) limits exposure if leaked. A server-stored refresh token lets the client obtain a new access token via /refresh, where rotating (deleting the old refresh token and issuing a new one) detects token theft and enables /logout revocation.
:::

:::qa
How does OAuth2 Authorization Code flow differ from hand-rolled JWT login?
---
In hand-rolled JWT login, your backend verifies username and BCrypt password directly and signs its own token. In OAuth2 Authorization Code + PKCE, the browser redirects to an Authorization Server (/authorize), the user authenticates there, and the app exchanges the returned authorization code at /token for tokens. Use OAuth2 for SSO and third-party identity.
:::

:::qa
Why use BCryptPasswordEncoder and ${JWT_SECRET} instead of hardcoded values?
---
BCrypt adds a per-password salt and adaptive work factor so leaked hashes resist brute-force attacks, unlike plaintext comparison. Reading ${JWT_SECRET} from environment config keeps signing keys out of source control and lets you rotate keys per environment.
:::

### Say this in the interview:

- "Verifying a JWT's signature and `exp` claim is **authentication** (`401`), whereas checking roles like `@PreAuthorize("hasRole('ADMIN')")` is **authorization** (`403`)."
- "We keep access JWTs short-lived (15 minutes), verify passwords with `BCryptPasswordEncoder` via `UserDetailsService`, and rotate/revoke refresh tokens on `/refresh` and `/logout`."
- "Hand-rolled JWT login is for simple first-party APIs; when we need SSO or third-party logins, we use OAuth2 Authorization Code + PKCE with an Authorization Server."
