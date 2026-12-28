---
title: Security and JWT
slug: security-jwt
section: spring
description: A JWT is a signed token the client sends back so the server knows who they are.
tags: [security, jwt, authentication]
template: concept
code: java
---

## Why it matters

Think of a library gate and a locked room. Showing an ID card at the gate is one thing; holding the key to the locked room is another. Chapter 23's API is still open — anyone can POST. This chapter adds both the gate and the room key.

Interviewers ask the difference between authentication and authorization, `401` versus `403`, token expiry, and password hashing. This chapter shows all of it in code.

In a real job Meera logs in and reads `/desk`, gets `403` on `/admin`, and Asha, being admin, gets `200`. No token, wrong password, junk token, and expired token are all `401`.

## Definition

A JWT (JSON Web Token) is a signed token the client sends with every request, so the server knows who the caller is without keeping a session. It has three parts: header, payload (claims), and signature.

Small example: login returns a 15-minute token. `/desk` answers with subject `Meera`; the same token gets `403` on `/admin`, because Meera is not an admin.

## How it works

### Two questions: authentication and authorization

Authentication means "who are you?" Checking the password at login is authentication. Verifying the token's signature is also authentication — the server confirms it issued the token and the caller is who the subject claims. Authorization means "are you allowed to do this?" The `ROLE_ADMIN` check on `/admin` is authorization.

Status codes follow from this. Identity not established — no token, bad signature, expired token, wrong password — is `401`. Identity established but not allowed — Meera's token is valid, but she is not an admin — is `403`. Calling signature verification "authorization" is wrong; it is authentication.

### Password, user, and role

A password is never stored or compared in plain text. The database holds a BCrypt hash: `passwordEncoder.encode("desk-40")` creates the hash, and login checks `passwords.matches(raw, hash)`. Never write a plain `equals` comparison — if the database leaks, every password is exposed. BCrypt mixes a salt into each hash, so two hashes of one password look different.

`UserDetailsService` loads the user from the repository: the `AppUser` row by username, its hash, and its role. Meera's role is `ROLE_USER`, Asha's is `ROLE_ADMIN`. The role travels in the token's `roles` claim. `JwtAuthenticationConverter` turns that claim into authorities so `@PreAuthorize("hasRole('ADMIN')")` works. `hasRole('ADMIN')` looks for `ROLE_ADMIN` inside — do not add the prefix twice. Without `@EnableMethodSecurity`, `@PreAuthorize` is silently ignored.

### Token: iat, exp, and the secret

The claims hold `subject` (who), `iat` (issued at), `exp` (expires at), and `roles`. The access token lives only 15 minutes. `JwtMiss` builds an expired token and sends it — the signature is valid, yet the answer is `401`, because `exp` has passed. Short expiry limits the damage if a token is stolen to 15 minutes. The token is never printed, because `iat` changes every run.

The signing secret is not hardcoded in code. The bean reads it from the `app.jwt.secret` property. In production that property comes from an environment variable or a secret manager, identical on every instance, and is never logged. This demo's `main` generates a random secret per run so the sample works without a real secret — do that in production and every restart kills all tokens and a second instance cannot verify them.

The chain is stateless and CSRF is off because this is a Bearer-token JSON API, not a browser form. `/login` is `permitAll`; everything else is `authenticated`. The CORS bean allows only `http://localhost:5173` — the browser frontend comes from another origin, so the preflight with the `Authorization` header must pass. Never put `*` in `allowedOrigins` when tokens or credentials travel.

Here is the complete `pom.xml` — copy it and the code runs with it. The parent is Boot 4.2.0; starters whose names differ in Boot 3.x say so in a comment. `spring-boot-starter-security` has the same name in both.

```xml pom.xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>
  <parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>4.2.0</version>   <!-- course version; interview baseline 3.x -->
    <relativePath/>
  </parent>
  <groupId>dev.learn</groupId>
  <artifactId>library-security</artifactId>
  <version>0.0.1-SNAPSHOT</version>
  <properties>
    <java.version>21</java.version>
  </properties>
  <dependencies>
    <!-- Boot 3.x name for the same starter: spring-boot-starter-web -->
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-webmvc</artifactId>
    </dependency>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>
    <!-- same name in Boot 3.x -->
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-security</artifactId>
    </dependency>
    <!-- Boot 3.x name: spring-boot-starter-oauth2-resource-server -->
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-security-oauth2-resource-server</artifactId>
    </dependency>
    <dependency>
      <groupId>com.h2database</groupId>
      <artifactId>h2</artifactId>
      <scope>runtime</scope>
    </dependency>
    <!-- Boot 3.x: one spring-boot-starter-test instead of the split test starters -->
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-webmvc-test</artifactId>
      <scope>test</scope>
    </dependency>
    <!-- Boot 3.x: org.springframework.security:spring-security-test -->
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-security-test</artifactId>
      <scope>test</scope>
    </dependency>
  </dependencies>
  <build>
    <plugins>
      <plugin>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-maven-plugin</artifactId>
      </plugin>
    </plugins>
  </build>
</project>
```

### Refresh token

The access token dies in 15 minutes, so a refresh token avoids logging in again and again: a long-lived, opaque (random) token used only to get a new access token. The server stores its hash, not the plain token. Every use rotates it: old revoked, new issued. Logout revokes it. If a revoked old token shows up again, treat it as theft and revoke all of the user's refresh tokens.

```java RefreshTokens.java
package dev.learn.library;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Base64;
import java.util.HexFormat;
import java.util.List;
import java.util.Optional;

class RefreshRow {
    String tokenHash;
    String username;
    Instant expiresAt;
    boolean revoked;
    RefreshRow(String tokenHash, String username, Instant expiresAt) {
        this.tokenHash = tokenHash; this.username = username; this.expiresAt = expiresAt;
    }
}

interface RefreshRepo {
    void save(RefreshRow row);
    Optional<RefreshRow> findByHash(String tokenHash);
    List<RefreshRow> findByUsername(String username);
}

public class RefreshTokens {
    private final RefreshRepo repo;
    private final SecureRandom random = new SecureRandom();
    RefreshTokens(RefreshRepo repo) { this.repo = repo; }

    String issue(String username) {
        byte[] raw = new byte[32];
        random.nextBytes(raw);
        String token = Base64.getUrlEncoder().withoutPadding().encodeToString(raw);
        repo.save(new RefreshRow(hash(token), username,
                Instant.now().plus(7, ChronoUnit.DAYS)));
        return token;
    }

    String rotate(String presented) {
        RefreshRow row = repo.findByHash(hash(presented))
                .orElseThrow(() -> new IllegalArgumentException("unknown refresh token"));
        if (row.revoked) {
            // An old token came back: treat it as theft, revoke every token of the user.
            repo.findByUsername(row.username).forEach(r -> { r.revoked = true; repo.save(r); });
            throw new IllegalArgumentException("refresh token reuse");
        }
        if (row.expiresAt.isBefore(Instant.now())) {
            throw new IllegalArgumentException("refresh token expired");
        }
        row.revoked = true;
        repo.save(row);
        return issue(row.username);
    }

    void revoke(String presented) {
        repo.findByHash(hash(presented)).ifPresent(row -> {
            row.revoked = true;
            repo.save(row);
        });
    }

    private String hash(String token) {
        try {
            byte[] digest = MessageDigest.getInstance("SHA-256")
                    .digest(token.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(digest);
        } catch (Exception ex) {
            throw new IllegalStateException(ex);
        }
    }
}
```

### Hand-rolled JWT versus OAuth2

This chapter is hand-rolled JWT: your own login, your own token. That is not OAuth2, even though the starter is named `oauth2-resource-server` — that starter only supplies the token-verification machinery.

In the OAuth2 authorization-code flow, login happens at an identity provider (Google, Keycloak, company SSO): (1) the app sends the user to the provider, (2) the user logs in there and consents, (3) the provider returns with a short-lived code, (4) the app exchanges that code server-side for an access token (and often an id token), (5) the API verifies the token with the provider's public key. The app never sees the user's password.

| | Hand-rolled JWT | OAuth2 / OIDC provider |
| --- | --- | --- |
| Login where | Your app, your password store | At the provider |
| When to use | Small internal API, learning | Google/SSO login, many apps |
| Password duty | Yours (BCrypt, reset, lockout) | The provider's |
| Pitfall | Secret leak, forgotten expiry | Wrong redirect URI, code leak |

Which do I pick? Hand-rolled is fine for learning and a small API. For real users, SSO, or "Login with Google", take an OAuth2 provider — do not carry the password duty yourself.

## Example

First four refusals, then a good login and the `403`/`200` difference. Guess: `401` four times, then `401`, `200`, `200`, `Meera`, `403`, `200`, `200`, `admin`.

```java JwtMiss.java run
package dev.learn.library;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.security.SecureRandom;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Base64;
import java.util.List;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.data.jpa.repository.JpaRepository;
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
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter;
import org.springframework.security.oauth2.server.resource.authentication.JwtGrantedAuthoritiesConverter;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import com.nimbusds.jose.jwk.source.ImmutableSecret;

record Login(String name, String password) {}

@Entity
class AppUser {
    @Id private String username;
    private String passwordHash;
    private String role;
    public AppUser() {}
    public AppUser(String username, String passwordHash, String role) {
        this.username = username; this.passwordHash = passwordHash; this.role = role;
    }
    public String getPasswordHash() { return passwordHash; }
    public String getRole() { return role; }
}

interface UserRepo extends JpaRepository<AppUser, String> {}

@RestController
class DeskAuth {
    private final JwtEncoder encoder;
    private final UserDetailsService users;
    private final PasswordEncoder passwords;
    DeskAuth(JwtEncoder encoder, UserDetailsService users, PasswordEncoder passwords) {
        this.encoder = encoder; this.users = users; this.passwords = passwords;
    }
    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody Login body) {
        UserDetails user;
        try {
            user = users.loadUserByUsername(body.name());
        } catch (UsernameNotFoundException ex) {
            return ResponseEntity.status(401).build();
        }
        if (!passwords.matches(body.password(), user.getPassword())) {
            return ResponseEntity.status(401).build();
        }
        Instant now = Instant.now();
        List<String> roles = user.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority).toList();
        JwtClaimsSet claims = JwtClaimsSet.builder()
                .subject(user.getUsername())
                .issuedAt(now)
                .expiresAt(now.plus(15, ChronoUnit.MINUTES))
                .claim("roles", roles)
                .build();
        JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();
        String token = encoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue();
        return ResponseEntity.ok(token);
    }
    @GetMapping("/desk")
    public String desk(@AuthenticationPrincipal Jwt jwt) {
        return jwt.getSubject();
    }
    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public String admin() {
        return "admin";
    }
}

@SpringBootApplication
@EnableMethodSecurity
public class JwtMiss {
    @Bean
    PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
    @Bean
    UserDetailsService userDetailsService(UserRepo repo) {
        return username -> repo.findById(username)
                .map(u -> User.withUsername(username)
                        .password(u.getPasswordHash())
                        .authorities(u.getRole())
                        .build())
                .orElseThrow(() -> new UsernameNotFoundException(username));
    }
    @Bean
    SecretKey signingKey(@Value("${app.jwt.secret}") String base64Secret) {
        byte[] key = Base64.getDecoder().decode(base64Secret);
        return new SecretKeySpec(key, "HmacSHA256");
    }
    @Bean
    JwtEncoder jwtEncoder(SecretKey signingKey) {
        return new NimbusJwtEncoder(new ImmutableSecret<>(signingKey));
    }
    @Bean
    JwtDecoder jwtDecoder(SecretKey signingKey) {
        return NimbusJwtDecoder.withSecretKey(signingKey).macAlgorithm(MacAlgorithm.HS256).build();
    }
    @Bean
    JwtAuthenticationConverter jwtAuthenticationConverter() {
        JwtGrantedAuthoritiesConverter roles = new JwtGrantedAuthoritiesConverter();
        roles.setAuthoritiesClaimName("roles");
        roles.setAuthorityPrefix("");
        JwtAuthenticationConverter converter = new JwtAuthenticationConverter();
        converter.setJwtGrantedAuthoritiesConverter(roles);
        return converter;
    }
    @Bean
    CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration cors = new CorsConfiguration();
        cors.setAllowedOrigins(List.of("http://localhost:5173"));
        cors.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE"));
        cors.setAllowedHeaders(List.of("Authorization", "Content-Type"));
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", cors);
        return source;
    }
    @Bean
    org.springframework.security.web.SecurityFilterChain chain(
            HttpSecurity http, JwtAuthenticationConverter converter) throws Exception {
        return http
            .csrf(AbstractHttpConfigurer::disable)
            .cors(Customizer.withDefaults())
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth.requestMatchers("/login").permitAll().anyRequest().authenticated())
            .oauth2ResourceServer(oauth -> oauth.jwt(jwt -> jwt.jwtAuthenticationConverter(converter)))
            .build();
    }
    public static void main(String[] args) throws Exception {
        // No token, wrong password, bad token, expired token: all 401.
        byte[] secret = new byte[32];
        new SecureRandom().nextBytes(secret);
        System.setProperty("app.jwt.secret", Base64.getEncoder().encodeToString(secret));
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:jwtmiss;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        System.setProperty("spring.jpa.hibernate.ddl-auto", "create-drop");
        System.setProperty("spring.jpa.open-in-view", "false");
        try (var ctx = SpringApplication.run(JwtMiss.class, args)) {
            PasswordEncoder passwords = ctx.getBean(PasswordEncoder.class);
            ctx.getBean(UserRepo.class).saveAll(List.of(
                    new AppUser("Meera", passwords.encode("desk-40"), "ROLE_USER"),
                    new AppUser("Asha", passwords.encode("admin-40"), "ROLE_ADMIN")));
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpClient http = HttpClient.newHttpClient();
            System.out.println(get(http, port, "/desk", null).statusCode());
            System.out.println(login(http, port, "Meera", "nope").statusCode());
            System.out.println(get(http, port, "/desk", "not-a-token").statusCode());
            Instant past = Instant.now().minus(20, ChronoUnit.MINUTES);
            JwtClaimsSet expired = JwtClaimsSet.builder()
                    .subject("Meera").issuedAt(past)
                    .expiresAt(past.plus(15, ChronoUnit.MINUTES))
                    .claim("roles", List.of("ROLE_USER")).build();
            String expiredToken = ctx.getBean(JwtEncoder.class)
                    .encode(JwtEncoderParameters.from(
                            JwsHeader.with(MacAlgorithm.HS256).build(), expired))
                    .getTokenValue();
            System.out.println(get(http, port, "/desk", expiredToken).statusCode());
        }
    }
    static HttpResponse<String> get(HttpClient http, String port, String path, String token) throws Exception {
        HttpRequest.Builder b = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + path));
        if (token != null) b.header("Authorization", "Bearer " + token);
        return http.send(b.build(), HttpResponse.BodyHandlers.ofString());
    }
    static HttpResponse<String> login(HttpClient http, String port, String name, String password) throws Exception {
        HttpRequest req = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/login"))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(
                        "{\"name\":\"" + name + "\",\"password\":\"" + password + "\"}"))
                .build();
        return http.send(req, HttpResponse.BodyHandlers.ofString());
    }
}
```

**Expected output**

```output
401
401
401
401
```

```java JwtPass.java run
package dev.learn.library;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.security.SecureRandom;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Base64;
import java.util.List;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.data.jpa.repository.JpaRepository;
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
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter;
import org.springframework.security.oauth2.server.resource.authentication.JwtGrantedAuthoritiesConverter;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import com.nimbusds.jose.jwk.source.ImmutableSecret;

record Login(String name, String password) {}

@Entity
class AppUser {
    @Id private String username;
    private String passwordHash;
    private String role;
    public AppUser() {}
    public AppUser(String username, String passwordHash, String role) {
        this.username = username; this.passwordHash = passwordHash; this.role = role;
    }
    public String getPasswordHash() { return passwordHash; }
    public String getRole() { return role; }
}

interface UserRepo extends JpaRepository<AppUser, String> {}

@RestController
class DeskAuth {
    private final JwtEncoder encoder;
    private final UserDetailsService users;
    private final PasswordEncoder passwords;
    DeskAuth(JwtEncoder encoder, UserDetailsService users, PasswordEncoder passwords) {
        this.encoder = encoder; this.users = users; this.passwords = passwords;
    }
    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody Login body) {
        UserDetails user;
        try {
            user = users.loadUserByUsername(body.name());
        } catch (UsernameNotFoundException ex) {
            return ResponseEntity.status(401).build();
        }
        if (!passwords.matches(body.password(), user.getPassword())) {
            return ResponseEntity.status(401).build();
        }
        Instant now = Instant.now();
        List<String> roles = user.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority).toList();
        JwtClaimsSet claims = JwtClaimsSet.builder()
                .subject(user.getUsername())
                .issuedAt(now)
                .expiresAt(now.plus(15, ChronoUnit.MINUTES))
                .claim("roles", roles)
                .build();
        JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();
        String token = encoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue();
        return ResponseEntity.ok(token);
    }
    @GetMapping("/desk")
    public String desk(@AuthenticationPrincipal Jwt jwt) {
        return jwt.getSubject();
    }
    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public String admin() {
        return "admin";
    }
}

@SpringBootApplication
@EnableMethodSecurity
public class JwtPass {
    @Bean
    PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
    @Bean
    UserDetailsService userDetailsService(UserRepo repo) {
        return username -> repo.findById(username)
                .map(u -> User.withUsername(username)
                        .password(u.getPasswordHash())
                        .authorities(u.getRole())
                        .build())
                .orElseThrow(() -> new UsernameNotFoundException(username));
    }
    @Bean
    SecretKey signingKey(@Value("${app.jwt.secret}") String base64Secret) {
        byte[] key = Base64.getDecoder().decode(base64Secret);
        return new SecretKeySpec(key, "HmacSHA256");
    }
    @Bean
    JwtEncoder jwtEncoder(SecretKey signingKey) {
        return new NimbusJwtEncoder(new ImmutableSecret<>(signingKey));
    }
    @Bean
    JwtDecoder jwtDecoder(SecretKey signingKey) {
        return NimbusJwtDecoder.withSecretKey(signingKey).macAlgorithm(MacAlgorithm.HS256).build();
    }
    @Bean
    JwtAuthenticationConverter jwtAuthenticationConverter() {
        JwtGrantedAuthoritiesConverter roles = new JwtGrantedAuthoritiesConverter();
        roles.setAuthoritiesClaimName("roles");
        roles.setAuthorityPrefix("");
        JwtAuthenticationConverter converter = new JwtAuthenticationConverter();
        converter.setJwtGrantedAuthoritiesConverter(roles);
        return converter;
    }
    @Bean
    CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration cors = new CorsConfiguration();
        cors.setAllowedOrigins(List.of("http://localhost:5173"));
        cors.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE"));
        cors.setAllowedHeaders(List.of("Authorization", "Content-Type"));
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", cors);
        return source;
    }
    @Bean
    org.springframework.security.web.SecurityFilterChain chain(
            HttpSecurity http, JwtAuthenticationConverter converter) throws Exception {
        return http
            .csrf(AbstractHttpConfigurer::disable)
            .cors(Customizer.withDefaults())
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth.requestMatchers("/login").permitAll().anyRequest().authenticated())
            .oauth2ResourceServer(oauth -> oauth.jwt(jwt -> jwt.jwtAuthenticationConverter(converter)))
            .build();
    }
    public static void main(String[] args) throws Exception {
        // Signed token is not printed. User gets 403 on /admin, admin gets 200.
        byte[] secret = new byte[32];
        new SecureRandom().nextBytes(secret);
        System.setProperty("app.jwt.secret", Base64.getEncoder().encodeToString(secret));
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:jwtpass;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        System.setProperty("spring.jpa.hibernate.ddl-auto", "create-drop");
        System.setProperty("spring.jpa.open-in-view", "false");
        try (var ctx = SpringApplication.run(JwtPass.class, args)) {
            PasswordEncoder passwords = ctx.getBean(PasswordEncoder.class);
            ctx.getBean(UserRepo.class).saveAll(List.of(
                    new AppUser("Meera", passwords.encode("desk-40"), "ROLE_USER"),
                    new AppUser("Asha", passwords.encode("admin-40"), "ROLE_ADMIN")));
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpClient http = HttpClient.newHttpClient();
            System.out.println(get(http, port, "/desk", null).statusCode());
            HttpResponse<String> meera = login(http, port, "Meera", "desk-40");
            System.out.println(meera.statusCode());
            HttpResponse<String> desk = get(http, port, "/desk", meera.body());
            System.out.println(desk.statusCode());
            System.out.println(desk.body());
            System.out.println(get(http, port, "/admin", meera.body()).statusCode());
            HttpResponse<String> asha = login(http, port, "Asha", "admin-40");
            System.out.println(asha.statusCode());
            HttpResponse<String> admin = get(http, port, "/admin", asha.body());
            System.out.println(admin.statusCode());
            System.out.println(admin.body());
        }
    }
    static HttpResponse<String> get(HttpClient http, String port, String path, String token) throws Exception {
        HttpRequest.Builder b = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + path));
        if (token != null) b.header("Authorization", "Bearer " + token);
        return http.send(b.build(), HttpResponse.BodyHandlers.ofString());
    }
    static HttpResponse<String> login(HttpClient http, String port, String name, String password) throws Exception {
        HttpRequest req = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/login"))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(
                        "{\"name\":\"" + name + "\",\"password\":\"" + password + "\"}"))
                .build();
        return http.send(req, HttpResponse.BodyHandlers.ofString());
    }
}
```

**Expected output**

```output
401
200
200
Meera
403
200
200
admin
```

Line by line: `JwtMiss` returns `401` for no token, wrong password, junk token, and expired token. In `JwtPass`, Meera logs in, gets `200` and `Meera` on `/desk`, and `403` on `/admin`. Asha is admin and gets `200` and `admin` on `/admin`. The token and secret never reach stdout.

Try it yourself. New input: Sana holds a valid `ROLE_USER` token and calls `/admin`; a second request calls `/desk` with no token. What status does each get?

:::answer
Sana gets 403: the signature is valid and identity is established, but her roles hold only ROLE_USER and /admin has @PreAuthorize hasRole('ADMIN'). The token-less request gets 401: identity was never established. Permission failure is 403, identity failure is 401.
:::

## Common mistakes

- Calling signature verification "authorization". It is authentication; the role check is authorization.
- Storing a password in plain text or comparing with `equals`. Use a BCrypt hash and `matches`.
- Issuing a token with no `exp`. A stolen token works forever; keep a 15-minute expiry.
- Hardcoding or logging the secret. Take it from config or the environment.
- Forgetting `@EnableMethodSecurity`. `@PreAuthorize` is silently ignored and `/admin` opens up.
- CORS `allowedOrigins("*")` on a token API. Name only your frontend's origin.

## Summary

- **Authentication.** Password check and signature verification — who you are. Failure is `401`.
- **Authorization.** Role check — whether you are allowed. Failure is `403`.
- **Token.** `iat` plus 15-minute `exp` plus `roles` claim; an expired token is `401`.
- **Password.** BCrypt hash, `UserDetailsService` from the repository, never a plain compare.
- **Refresh/OAuth2.** Refresh tokens rotate and revoke; for real login an OAuth2 provider is better.

Next is chapter 26, actuator and logging. Chapter 24's security test uses this same `/admin`.

## Practice

1. New user Kabir has `ROLE_USER`. What does his valid token get on `/desk` and `/admin`, and why?

:::answer
200 and subject Kabir on /desk, because the signature is valid and the route only demands authenticated. 403 on /admin, because the roles hold no ROLE_ADMIN. Identity is established, so it is not 401.
:::

2. A token was issued at 10:00 with `exp` 10:15. At 10:16 the same token is sent, then a refresh token buys a new access token, and the old refresh token is sent again. What happens?

:::answer
At 10:16 the access token is expired, so despite a valid signature the answer is 401. The refresh gives a new access token and rotates — the old refresh token is revoked. Sending that old refresh token again counts as reuse and revokes all of the user's refresh tokens.
:::

## Interview Q&A

:::qa
What is the difference between authentication and authorization?
---
Authentication asks who you are — the password check and token signature verification. Authorization asks whether you are allowed — the role check. The first failing is 401, the second failing is 403.
:::

:::qa
When is it 401, and when 403?
---
When identity is not established — no token, bad signature, expired token, or wrong password — it is 401. When identity is established but the role does not allow it, like USER on /admin, it is 403.
:::

:::qa
Why BCrypt for passwords, not plain text?
---
If the database leaks, plain passwords are all exposed. BCrypt makes a slow salted hash, and login checks with matches. You never write a plain equals comparison.
:::

:::qa
Why a 15-minute access token, and why a refresh token?
---
A stolen short access token only harms you for 15 minutes. The refresh token buys a new access token without logging in again. It rotates on every use and is revoked on logout.
:::

:::qa
How does hand-rolled JWT differ from OAuth2?
---
Hand-rolled keeps login and the password store in your app. In the OAuth2 authorization-code flow login happens at the provider and the app trades a code for a token, never seeing the password. For SSO or Google login, take the provider.
:::
