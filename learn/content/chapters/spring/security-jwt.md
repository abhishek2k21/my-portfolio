---
title: Security aur JWT
slug: security-jwt
section: spring
description: JWT woh signed token hai jo client wapas bhejta hai, taaki server jaan sake ki yeh kaun hai.
tags: [security, jwt, authentication]
template: concept
code: java
---

## Why it matters

Socho library ka gate hai aur ek band kamra hai. Gate par pehchaan card dikhana ek baat hai, band kamre ki chaabi hona doosri baat hai. Chapter 23 ki API abhi khuli hai — koi bhi POST bhej sakta hai. Is chapter mein gate bhi lagega aur kamre ki chaabi bhi.

Interviewer authentication aur authorization ka farq, `401` banam `403`, token expiry, aur password hashing poochta hai. Yeh chapter wahi sab code mein dikhata hai.

Asli job mein Meera login karke `/desk` padhti hai, `/admin` par use `403` milta hai, aur Asha admin hone par `200` paati hai. Bina token, galat password, kharab token, aur expire token — chaaron `401` hain.

## Definition

JWT (JSON Web Token) ek signed token hai jo client har request ke saath bhejta hai, taaki server bina session rakhe jaan sake ki caller kaun hai. Token ke teen hisse hain: header, payload (claims), aur signature.

Chhota example: login par 15 minute ka token milta hai. `/desk` usse subject `Meera` deta hai; wahi token `/admin` par `403` deta hai, kyunki Meera admin nahi hai.

## How it works

### Do sawal: authentication aur authorization

Authentication matlab "tum kaun ho?" Login par password check hona authentication hai. Token ka signature verify hona bhi authentication hai — server pakka karta hai ki token usi ne banaya tha aur caller wahi hai jo subject mein likha hai. Authorization matlab "tumhe yeh kaam karne ki ijaazat hai?" `/admin` par `ROLE_ADMIN` check authorization hai.

Isi se status banta hai. Pehchaan na bane — token nahi, signature galat, token expire, password galat — toh `401`. Pehchaan ban gayi par ijaazat nahi — Meera ka token sahi hai, par woh admin nahi — toh `403`. Signature check ko authorization kehna galat hai; woh authentication hai.

### Password, user, aur role

Password kabhi plain text mein store ya compare nahi hota. Database mein BCrypt hash rehta hai: `passwordEncoder.encode("desk-40")` hash banata hai, login par `passwords.matches(raw, hash)` check karta hai. Plain `equals` compare kabhi mat likho — database leak hua toh saare password khul jaayenge. BCrypt har hash mein salt milata hai, isliye ek hi password ke do hash alag dikhte hain.

`UserDetailsService` repository se user laata hai: username se `AppUser` row, uska hash, aur uska role. Meera ka role `ROLE_USER` hai, Asha ka `ROLE_ADMIN`. Role token ke `roles` claim mein jaata hai. `JwtAuthenticationConverter` us claim ko authorities mein badalta hai, taaki `@PreAuthorize("hasRole('ADMIN')")` kaam kare. `hasRole('ADMIN')` andar `ROLE_ADMIN` dhoondta hai — prefix do baar mat lagao. `@EnableMethodSecurity` ke bina `@PreAuthorize` chupchaap ignore ho jaata hai.

### Token: iat, exp, aur secret

Claims mein `subject` (kaun), `iat` (kab bana), `exp` (kab expire), aur `roles` hain. Access token sirf 15 minute jeeta hai. `JwtMiss` ek expire token banakar bhejta hai — signature sahi hai, phir bhi `401`, kyunki `exp` beet chuka hai. Chhota expiry isliye: token chori ho toh nuksaan 15 minute tak seemit hai. Token print nahi hota, kyunki `iat` har run badalta hai.

Signing secret code mein hardcode nahi hai. Bean use `app.jwt.secret` property se padhta hai. Production mein yeh property environment variable ya secret manager se aayegi, har instance par ek hi, aur kabhi log nahi hogi. Is demo ke `main` mein har run ek random secret banta hai taaki sample bina asli secret ke chale — production mein aisa karoge toh restart par saare token mar jaayenge aur doosri instance token verify nahi kar paayegi.

Chain stateless hai, CSRF band hai kyunki yeh Bearer token wali JSON API hai, browser form nahi. `/login` `permitAll` hai, baaki sab `authenticated`. CORS bean sirf `http://localhost:5173` ko ijazat deta hai — browser ka frontend doosre origin se aata hai, isliye `Authorization` header ke saath preflight pass hona chahiye. `allowedOrigins` mein `*` mat lagao jab credentials ya token ja rahe hon.

Poora `pom.xml` yeh hai — copy karke code ke saath chalega. Parent Boot 4.2.0 hai; jin starter ke naam Boot 3.x mein alag hain, woh comment mein likhe hain. `spring-boot-starter-security` ka naam dono mein ek hai.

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

Access token 15 minute mein marega, toh user ko baar-baar login na karna pade isliye refresh token hota hai: lamba jeene wala, opaque (random) token, jo sirf naya access token lene ke kaam aata hai. Server uska hash store karta hai, plain token nahi. Har use par rotation hota hai: purana revoke, naya issue. Logout par revoke. Agar revoke kiya hua purana token phir aaye, toh chori maan kar user ke saare refresh token revoke kar do.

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

### Hand-rolled JWT banam OAuth2

Yeh chapter hand-rolled JWT hai: apna login, apna token. Yeh OAuth2 nahi hai, bhale hi starter ke naam mein `oauth2-resource-server` hai — woh starter sirf token verify karne ki machine deta hai.

OAuth2 authorization-code flow mein login kisi identity provider (Google, Keycloak, company ka SSO) ke paas hota hai: (1) app user ko provider par bhejta hai, (2) user wahan login karke consent deta hai, (3) provider ek short-lived code ke saath wapas bhejta hai, (4) app server-side us code ko access token (aur aksar id token) se badalta hai, (5) API us token ko provider ki public key se verify karti hai. App ko user ka password kabhi dikhta hi nahi.

| | Hand-rolled JWT | OAuth2 / OIDC provider |
| --- | --- | --- |
| Login kahan | Apni app, apna password store | Provider ke paas |
| Kab use karo | Chhoti internal API, seekhna | Google/SSO login, kai apps |
| Password zimmedari | Tumhari (BCrypt, reset, lockout) | Provider ki |
| Pitfall | Secret leak, expiry bhoolna | Galat redirect URI, code leak |

Kaun sa chunoon? Seekhne aur chhoti API ke liye hand-rolled theek hai. Asli users, SSO, ya "Login with Google" ho toh OAuth2 provider lo — password ki zimmedari mat uthao.

## Example

Pehle chaar refusal, phir sahi login aur `403`/`200` ka farq. Guess: `401` chaar baar, phir `401`, `200`, `200`, `Meera`, `403`, `200`, `200`, `admin`.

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

Line by line: `JwtMiss` bina token, galat password, kharab token, aur expire token — chaaron par `401` deta hai. `JwtPass` mein Meera login karke `/desk` par `200` aur `Meera` paati hai, `/admin` par `403`. Asha admin hai, use `/admin` par `200` aur `admin` milta hai. Token aur secret stdout par kabhi nahi aate.

Khud try karo. Naya input: Sana ke paas sahi `ROLE_USER` token hai aur woh `/admin` gayi; doosri request bina token ke `/desk` gayi. Dono ke status kya honge?

:::answer
Sana ko 403: token ka signature sahi hai, pehchaan bani, par roles mein sirf ROLE_USER hai aur /admin par @PreAuthorize hasRole('ADMIN') hai. Bina token wali request ko 401: pehchaan hi nahi bani. Ijaazat fail 403 hai, pehchaan fail 401.
:::

## Common mistakes

- Signature verification ko authorization kehna. Woh authentication hai; role check authorization hai.
- Password plain text mein store ya `equals` se compare karna. BCrypt hash aur `matches` use karo.
- Token bina `exp` ke banana. Chori token hamesha chalega; 15 minute ka expiry rakho.
- Secret code mein hardcode ya log karna. Config/environment se lo.
- `@EnableMethodSecurity` bhoolna. `@PreAuthorize` chupchaap ignore ho jaata hai aur `/admin` khul jaata hai.
- CORS mein `allowedOrigins("*")` token wali API par. Sirf apne frontend ka origin likho.

## Summary

- **Authentication.** Password check aur signature verify — kaun ho. Fail toh `401`.
- **Authorization.** Role check — ijaazat hai ya nahi. Fail toh `403`.
- **Token.** `iat` + 15 minute `exp` + `roles` claim; expire token `401` hai.
- **Password.** BCrypt hash, `UserDetailsService` repository se, plain compare kabhi nahi.
- **Refresh/OAuth2.** Refresh rotate aur revoke hota hai; asli login ke liye OAuth2 provider behtar hai.

Agla chapter 26 actuator aur logging hai. Chapter 24 ka security test yahi `/admin` use karta hai.

## Practice

1. Naya user Kabir `ROLE_USER` hai. Uska sahi token `/desk` aur `/admin` par kya dega, aur kyun?

:::answer
/desk par 200 aur subject Kabir, kyunki signature sahi hai aur route sirf authenticated maangta hai. /admin par 403, kyunki roles mein ROLE_ADMIN nahi hai. Pehchaan bani hai, isliye 401 nahi.
:::

2. Token 10:00 par bana, `exp` 10:15 hai. 10:16 par wahi token bheja, phir refresh token se naya access token liya, aur purana refresh token dobara bheja. Kya hoga?

:::answer
10:16 par access token expire hai, isliye sahi signature ke bawjood 401. Refresh se naya access token milega aur refresh token rotate hoga — purana revoke. Wahi purana refresh dobara bhejne par reuse maana jaayega aur user ke saare refresh token revoke ho jaayenge.
:::

## Interview Q&A

:::qa
Authentication aur authorization mein farq kya hai?
---
Authentication poochta hai tum kaun ho — password check aur token signature verify yahi hai. Authorization poochta hai tumhe ijaazat hai ya nahi — role check yahi hai. Pehla fail toh 401, doosra fail toh 403.
:::

:::qa
401 kab aata hai, 403 kab?
---
Jab pehchaan na bane — token nahi, signature galat, token expire, ya password galat — tab 401. Jab pehchaan ban jaaye par role ijazat na de, jaise USER ka /admin, tab 403.
:::

:::qa
Password BCrypt se kyun, plain kyun nahi?
---
Database leak ho toh plain password sab khul jaayenge. BCrypt salt ke saath slow hash banata hai, aur login par matches check hota hai. Plain equals compare kabhi nahi likhte.
:::

:::qa
Access token 15 minute ka kyun, refresh token kyun?
---
Chhota access token chori ho toh nuksaan 15 minute tak seemit rehta hai. Refresh token naya access token deta hai bina dobara login ke. Har use par woh rotate hota hai aur logout par revoke.
:::

:::qa
Hand-rolled JWT aur OAuth2 mein kya farq hai?
---
Hand-rolled mein login aur password store apni app ke paas hai. OAuth2 authorization-code flow mein login provider ke paas hota hai aur app ko code se token milta hai, password kabhi nahi dikhta. SSO ya Google login ho toh provider lo.
:::
