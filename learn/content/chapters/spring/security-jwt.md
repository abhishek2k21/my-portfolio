---
title: Security and JWT
slug: security-jwt
section: spring
description: BCrypt, UserDetailsService, exp claims, refresh rotation, @PreAuthorize 403, CORS, aur OAuth2 ke comparison ke saath hand-rolled JWT authentication.
tags: [security, jwt, bcrypt, authentication, authorization]
template: concept
code: java
---

## Why it matters

Abhi tak ek open API mein koi bhi caller kisi bhi row ko overwrite kar sakta hai. Data badalne se pehle server ko jaanna hota hai ki **aap kaun ho** (authentication) aur **aapko kya karne ki permission hai** (authorization).

Interviewers aapse expect karte hain ki aap authentication aur authorization ko alag rakhein, `BCryptPasswordEncoder` se passwords verify karein, JWT par short `exp` lifetime lagayein, refresh tokens rotate karein, `@PreAuthorize` se `403` enforce karein, CORS configure karein, aur jaanein ki hand-rolled JWT ki jagah OAuth2 kab use hota hai.

Asli job mein: user repository-backed `UserDetailsService` se login karta hai, 15-minute ka access JWT aur ek refresh token paata hai, aur har request par bearer token bhejta hai. Yahan `JwtMiss` teen `401` rejections (missing token, galat `BCrypt` password, aur expired JWT) dikhata hai, jabki `JwtPass` `200` login, `200` `/desk`, admin-only route par `403`, aur `200` refresh rotation dikhata hai.

## Definition

Airport example socho: security gate par passport dikhana batata hai ki **aap kaun ho** (authentication—login par aur har request par JWT signature + `exp` check karne par). Lounge ke darwaze par boarding pass dikhana batata hai ki **aapko andar jaane ki permission hai ya nahi** (authorization—`ROLE_ADMIN` vs `ROLE_USER` check karna).

JWT (JSON Web Token) ek signed, time-limited token hai jise client `Authorization: Bearer <token>` mein bhejta hai taaki stateless servers bina server-side session store kiye har request ko authenticate kar sakein.

## How it works

### Dependency setup: Boot 4.2.0 vs Boot 3.x

Boot 4.2.0 aur Boot 3.x dono `spring-boot-starter-security` aur `spring-boot-starter-oauth2-resource-server` (`JwtEncoder`/`JwtDecoder` ke liye) use karte hain. Boot 4.2.0 mein `spring-boot-starter-webmvc` lagta hai, jabki Boot 3.x mein `spring-boot-starter-web` (dono `SecurityFilterChain` bean aur `jakarta.servlet.*` use karte hain).

```xml
<!-- Spring Boot 4.2.0 (Boot 3.x mein webmvc ki jagah spring-boot-starter-web) -->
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

### Authentication vs authorization (aur `BCrypt` + `UserDetailsService`)

- **Authentication (`401 Unauthorized`):** Pehchan verify karna. `/login` par `UserDetailsService` repository se user load karta hai aur `BCryptPasswordEncoder.matches(raw, hash)` password check karta hai—kabhi plaintext `.equals()` mat karo. Agli requests par `oauth2ResourceServer` JWT ka cryptographic signature aur `exp` timestamp verify karta hai. Signature verification **authentication** hai, authorization nahi.
- **Authorization (`403 Forbidden`):** Authentication pass hone ke *baad* permissions check karna. `@EnableMethodSecurity` ke saath `@PreAuthorize("hasRole('ADMIN')")` ek authenticated `ROLE_USER` ko `403` se rokta hai, `401` se nahi.

### Access tokens (`iat`, `exp`), refresh rotation, secret config, aur CORS

Access tokens ko short-lived rakho (jaise `iat` aur `exp` se 15 minutes) kyunki stateless JWT ko expire hone se pehle revoke nahi kiya ja sakta. Iske saath server-side stored refresh token rakho: `POST /refresh` par purane refresh token ko **revoke** karke naya access + refresh pair issue karo (rotation), aur `POST /logout` par refresh token delete karo.

Signing key ko kabhi source code mein hardcode mat karo—use environment/config (`jwt.secret=${JWT_SECRET}`) se load karo. Doosre origin ke browser clients ke liye `CorsConfigurationSource` bean mein explicit `allowedOrigins` aur `.cors(Customizer.withDefaults())` lagao, aur CSRF sirf stateless bearer-token APIs ke liye disable rakho.

### Hand-rolled JWT vs OAuth2 Authorization Code flow

Yeh chapter **hand-rolled first-party JWT login** dikhata hai—OAuth2 nahi. **OAuth2 Authorization Code + PKCE** mein app browser ko Authorization Server (Keycloak, Auth0, Google) ke `/authorize` endpoint par bhejti hai, user wahan login aur consent deta hai, server authorization `code` lautata hai, aur backend `/token` par us code ko access/ID token se exchange karta hai.

**OAuth2/OIDC** tab use karo jab aapko multiple apps mein SSO, third-party login ("Sign in with Google"), ya centralized identity chahiye. **Hand-rolled JWT** sirf simple single-app username/password APIs ke liye rakho.

| | Session | Hand-rolled JWT | OAuth2 / OIDC |
| --- | --- | --- | --- |
| Identity kaun check karta hai | Server `HttpSession` cookie | Local `/login` + `BCrypt` + JWT | External Authorization Server (`/authorize`, `/token`) |
| Multiple nodes par stateless | Shared session store chahiye | Haan (signature + `exp` check) | Haan (JWKS public keys) |
| Revocation | Turant (session delete) | Short `exp` + refresh token store | Short `exp` + IdP revocation |
| Kab best hai | Server-rendered browser apps | Simple first-party REST APIs | SSO, third-party login, enterprise apps |

## Example

Pehle `JwtMiss` teen `401` rejections dikhata hai: missing token, galat `BCrypt` password, aur ek **expired** JWT (`exp` past mein). Doosre mein `JwtPass` `Meera` (`ROLE_USER`) se login karta hai, `/desk` padhta hai (`200`), admin-only `DELETE /desk/1` par `403` paata hai, aur refresh token rotate karta hai (`200`).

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
            // 3. Expired JWT (exp past mein) -> 401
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
            // ROLE_USER @PreAuthorize("hasRole('ADMIN')") ko call kare -> 403 Forbidden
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

Khud try karo. `JwtPass` mein `DELETE /desk/1` `401` ki jagah `403` kyun deta hai?

:::answer
Bearer token ka signature valid hai aur exp expire nahi hua hai, isliye Meera ROLE_USER ke roop mein authenticate ho jaati hai. Uske baad authorization @PreAuthorize("hasRole('ADMIN')") check karta hai aur 403 Forbidden se reject karta hai.
:::

## Common mistakes

- JWT signature verification ko "authorization" kehna—signature aur `exp` check **authentication** (`401`) hai; `@PreAuthorize` jaise role checks **authorization** (`403`) hain.
- Bina `exp` claim ke JWT issue karna—leak hone par woh token hamesha ke liye valid rehta hai.
- `BCryptPasswordEncoder.matches()` ki jagah plaintext `.equals()` se password compare karna.
- Signing key ko source code mein hardcode karna, jabki use `${JWT_SECRET}` se config/env se lena chahiye.
- `/refresh` aur `/logout` par purane refresh token ko revoke/rotate kiye bina reuse hone dena.
- Hand-rolled JWT login ko OAuth2 Authorization Code flow samajh lena.

## Summary

- **Authentication (`401`).** `UserDetailsService` + `BCryptPasswordEncoder` se credentials verify karo, aur har request par JWT signature + `exp` check karo.
- **Authorization (`403`).** `@EnableMethodSecurity` aur `@PreAuthorize` se roles (`ROLE_ADMIN`, `ROLE_USER`) enforce karo.
- **Short-lived + refresh.** Access tokens par `iat` aur `exp` (15 min) rakho; `/refresh` aur `/logout` par refresh tokens rotate aur revoke karo.
- **Config & CORS.** `${JWT_SECRET}` ko environment config se load karo aur explicit `CorsConfigurationSource` rules lagao.
- **OAuth2 vs hand-rolled.** SSO ya third-party login ke liye OAuth2 Authorization Code + PKCE use karo; simple first-party APIs ke liye hand-rolled JWT.

Agla chapter Actuator health aur structured logging kholta hai—aur dikhata hai ki Boot 4 vs Boot 3 health details kaise report karta hai.

## Practice

1. Agar `Meera` `/refresh` se rotation hone ke baad wahi *purana* refresh token dobara bheje, toh `JwtPass` kaun sa status code dega aur kyun?

:::answer
401 Unauthorized. PassAuthController rotation ke waqt refreshStore se purana refresh token remove kar deta hai, isliye dobara bhejne par null milta hai aur request reject ho jaati hai.
:::

2. Aap ek SaaS app bana rahe ho jismein "Sign in with Google" aur teen microservices mein SSO chahiye. Hand-rolled JWT `/login` choose karoge ya OAuth2 Authorization Code + PKCE?

:::answer
OAuth2 Authorization Code + PKCE (ek Identity Provider ya OIDC ke saath). Hand-rolled JWT sirf local username/password handle karta hai aur federated SSO ya third-party consent flow nahi deta.
:::

## Interview Q&A

:::qa
JWT security mein authentication (401) aur authorization (403) mein kya farak hai?
---
Authentication check karta hai ki caller kaun hai—/login par BCrypt password match se ya API calls par JWT signature aur exp claim verify karke. Fail hone par 401 aata hai. Authorization authentication ke baad check karta hai ki caller kya kar sakta hai (jaise @PreAuthorize("hasRole('ADMIN')")). Fail hone par 403 aata hai.
:::

:::qa
Access JWTs ko short-lived kyun rakhte hain, aur refresh tokens kaise madad karte hain?
---
Stateless JWTs ko exp se pehle revoke karna mushkil hai, isliye unhe short-lived (jaise 15 minutes) rakhne se leak ka risk kam hota hai. Server-stored refresh token se client /refresh par naya access token le sakta hai, aur rotation (purana delete karke naya issue karna) token theft pakadne aur /logout revocation mein madad karta hai.
:::

:::qa
OAuth2 Authorization Code flow hand-rolled JWT login se kaise alag hai?
---
Hand-rolled JWT mein aapka backend khud username aur BCrypt password check karke token sign karta hai. OAuth2 Authorization Code + PKCE mein browser Authorization Server (/authorize) par redirect hota hai, user wahan login karta hai, aur app /token par authorization code ko tokens se exchange karti hai. SSO aur third-party login ke liye OAuth2 use hota hai.
:::

:::qa
Hardcoded values ki jagah BCryptPasswordEncoder aur ${JWT_SECRET} kyun use karte hain?
---
BCrypt har password ke liye salt aur adaptive work factor lagata hai taaki leaked hashes brute-force se bachein. ${JWT_SECRET} environment config se lene par signing key source control se bahar rehti hai aur har environment mein rotate ho sakti hai.
:::

### Interview me ye bolo:

- "JWT ka signature aur `exp` claim verify karna **authentication** (`401`) hai, jabki `@PreAuthorize("hasRole('ADMIN')")` jaise role checks **authorization** (`403`) hain."
- "Hum access JWT ko short-lived (15 minutes) rakhte hain, `UserDetailsService` + `BCryptPasswordEncoder` se password verify karte hain, aur `/refresh` tatha `/logout` par refresh tokens rotate/revoke karte hain."
- "Hand-rolled JWT login simple first-party APIs ke liye hai; SSO ya third-party login ke liye hum Authorization Server ke saath OAuth2 Authorization Code + PKCE use karte hain."
