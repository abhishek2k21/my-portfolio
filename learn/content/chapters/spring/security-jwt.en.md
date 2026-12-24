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

Right now, the API is completely open so anyone can send a `POST` request. Before modifying data, the server needs to know who you are and whether you are allowed to make that change—otherwise any caller can overwrite any row.

Interviewers expect you to separate authentication from authorization, issue a signed token on login, and return `401` when the token is missing or invalid. Authentication asks who you are, while authorization asks what you are allowed to do.

Where you'll see this in a real job: a user logs in first and then sends the returned token with every write request, without ever exposing passwords or signing keys in logs. Here, `JwtMiss` returns `401` three times, while `JwtPass` shows an unauthenticated `401`, a `200` login, and a `200` response from `/desk` with the subject `Meera`.

## Definition

A JWT (JSON Web Token) is a signed token that the client sends back on each request so the server can verify who they are. Because the token carries a cryptographic signature created with a secret key, the server only checks the signature rather than storing login state in memory.

A tiny example: `GET /desk` with no header returns `401`, whereas after a valid login, that same `GET` returns the subject `Meera`.

## How it works

### Two questions

When a client logs in with username `Meera` and password `desk-40`, the server issues a token—that step is authentication. A wrong password returns `401` with no token because the caller could not be identified (as shown on the second line of `JwtMiss`). Once a token exists, `/desk` only runs if the token's signature is valid—that step is authorization, ensuring requests without a valid token are blocked. This sample has a single logged-in role; finer rules like allowing only specific users to update fees come later, while this chapter locks down the status codes and the subject.

The `SecurityFilterChain` bean configures these rules. CSRF protection is disabled because this is a stateless JSON API rather than a browser form (CSRF stops another website's form from reusing your browser login). The session policy is `STATELESS`, meaning the server stores no login session and every request must carry its own token. `/login` is marked `permitAll` so callers can authenticate without a token, while all other endpoints require `authenticated`, and `oauth2ResourceServer` decodes incoming JWTs using the same key that signed them.

### The token

The signing key is a sample string long enough for `HmacSHA256`, the algorithm used to sign the token, and it is never printed to `System.out`. `JwtGateTest` verifies that the login response body never leaks the key text and that the generated token contains two dots—separating its three parts: header (token type), payload (claims such as the subject), and signature (the verification check).

`JwtPass` does not print the raw token because its `iat` (issued-at timestamp) changes on every run. Instead, it prints the subject extracted via `@AuthenticationPrincipal Jwt` and `getSubject()`, which returns `Meera` from the login claim.

When a request arrives with no `Authorization` header, the security filter returns `401` before the controller ever runs. Sending `Bearer not-a-token` also returns `401` because signature verification fails (`Bearer` is the prefix placed before the token in the header). `JwtMiss` prints only the three status codes without bodies so Spring Boot's default error text does not become part of the contract.

Because the resource-server starter is on the classpath and our security configuration handles auth directly, Spring Boot does not generate a random user password in stdout. The H2 database properties remain in this file only because the module includes JPA and needs them to boot the context—no database rows are read in this chapter.

Maven runs `JwtGateTest` over the same two flows: three `401` failures, and a signed token whose subject is `Meera`, without ever printing the secret.

| | Session | JWT |
| --- | --- | --- |
| What it is | The server remembers the login | Signed text the client keeps |
| Syntax | A cookie and `HttpSession` | `Authorization: Bearer` and `JwtEncoder` |
| When to use | One server and a browser form | Many instances, a phone, or an API |
| Speed or memory | A session store for each login | Verify the token, store nothing, but the token is long |
| Common pitfall | The next machine does not know the session | Printing the key, or locking `iat` in a test |

Which one should you pick? Use JWT for this API so any server instance can verify tokens with the same key, and use sessions when a single server hands cookies to a browser. Here, sessions are off and the signing key is just a sample—in production, always load the real secret from an environment variable and never print it.

## Example

Three refusals first. Then one real login whose token stays hidden. Guess: `401` three times, then `401`, `200`, `200`, `Meera`.

```java JwtMiss.java run
package dev.learn.library;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.ResponseEntity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.context.annotation.Bean;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import com.nimbusds.jose.jwk.source.ImmutableSecret;

record Login(String name, String password) {}

@RestController
class DeskAuth {
    private final JwtEncoder encoder;
    DeskAuth(JwtEncoder encoder) { this.encoder = encoder; }
    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody Login body) {
        if (!"Meera".equals(body.name()) || !"desk-40".equals(body.password())) {
            return ResponseEntity.status(401).build();
        }
        JwtClaimsSet claims = JwtClaimsSet.builder().subject(body.name()).build();
        JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();
        String token = encoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue();
        return ResponseEntity.ok(token);
    }
    @GetMapping("/desk")
    public String desk(@AuthenticationPrincipal Jwt jwt) {
        return jwt.getSubject();
    }
}

@SpringBootApplication
public class JwtMiss {
    @Bean
    SecretKey sampleKey() {
        return new SecretKeySpec("library-desk-sample-key-32bytes!".getBytes(StandardCharsets.UTF_8), "HmacSHA256");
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
    org.springframework.security.web.SecurityFilterChain chain(HttpSecurity http) throws Exception {
        return http
            .csrf(AbstractHttpConfigurer::disable)
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth.requestMatchers("/login").permitAll().anyRequest().authenticated())
            .oauth2ResourceServer(oauth -> oauth.jwt(jwt -> {}))
            .build();
    }
    public static void main(String[] args) throws Exception {
        // A missing token, a wrong password, and a bad token are all 401.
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
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpClient http = HttpClient.newHttpClient();
            HttpResponse<String> denied = http.send(
                HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/desk")).build(),
                HttpResponse.BodyHandlers.ofString());
            System.out.println(denied.statusCode());
            HttpRequest bad = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/login"))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString("{\"name\":\"Meera\",\"password\":\"nope\"}"))
                .build();
            System.out.println(http.send(bad, HttpResponse.BodyHandlers.ofString()).statusCode());
            HttpRequest junk = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/desk"))
                .header("Authorization", "Bearer not-a-token")
                .build();
            System.out.println(http.send(junk, HttpResponse.BodyHandlers.ofString()).statusCode());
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

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.ResponseEntity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.context.annotation.Bean;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import com.nimbusds.jose.jwk.source.ImmutableSecret;

record Login(String name, String password) {}

@RestController
class DeskAuth {
    private final JwtEncoder encoder;
    DeskAuth(JwtEncoder encoder) { this.encoder = encoder; }
    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody Login body) {
        if (!"Meera".equals(body.name()) || !"desk-40".equals(body.password())) {
            return ResponseEntity.status(401).build();
        }
        JwtClaimsSet claims = JwtClaimsSet.builder().subject(body.name()).build();
        JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();
        String token = encoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue();
        return ResponseEntity.ok(token);
    }
    @GetMapping("/desk")
    public String desk(@AuthenticationPrincipal Jwt jwt) {
        return jwt.getSubject();
    }
}

@SpringBootApplication
public class JwtPass {
    @Bean
    SecretKey sampleKey() {
        return new SecretKeySpec("library-desk-sample-key-32bytes!".getBytes(StandardCharsets.UTF_8), "HmacSHA256");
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
    org.springframework.security.web.SecurityFilterChain chain(HttpSecurity http) throws Exception {
        return http
            .csrf(AbstractHttpConfigurer::disable)
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth.requestMatchers("/login").permitAll().anyRequest().authenticated())
            .oauth2ResourceServer(oauth -> oauth.jwt(jwt -> {}))
            .build();
    }
    public static void main(String[] args) throws Exception {
        // Signed token is not printed. The desk returns the subject.
        System.setProperty("server.port", "0");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        System.setProperty("spring.datasource.url", "jdbc:h2:mem:jwt;DB_CLOSE_DELAY=-1");
        System.setProperty("spring.datasource.username", "sa");
        System.setProperty("spring.datasource.password", "");
        System.setProperty("spring.jpa.hibernate.ddl-auto", "create-drop");
        System.setProperty("spring.jpa.open-in-view", "false");
        try (var ctx = SpringApplication.run(JwtPass.class, args)) {
            String port = ctx.getEnvironment().getProperty("local.server.port");
            HttpClient http = HttpClient.newHttpClient();
            HttpResponse<String> denied = http.send(
                HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/desk")).build(),
                HttpResponse.BodyHandlers.ofString());
            System.out.println(denied.statusCode());
            HttpRequest login = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/login"))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString("{\"name\":\"Meera\",\"password\":\"desk-40\"}"))
                .build();
            HttpResponse<String> token = http.send(login, HttpResponse.BodyHandlers.ofString());
            System.out.println(token.statusCode());
            HttpRequest desk = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/desk"))
                .header("Authorization", "Bearer " + token.body())
                .build();
            HttpResponse<String> ok = http.send(desk, HttpResponse.BodyHandlers.ofString());
            System.out.println(ok.statusCode());
            System.out.println(ok.body());
        }
    }
}
```

**Expected output**

```output
401
200
200
Meera
```

The first line of `JwtMiss` is `/desk` with no header. The second is a login with the wrong password. The third is `Bearer not-a-token`. `JwtPass` starts with that same missing-header `401`. The login is `200`, and the token stays in a variable. The next GET, with that header, is `200` and the body is the subject `Meera`. The password is in the source so the sample can run. The password and the key are not in the output.

Line by line, `JwtMiss` sends three requests and prints only the status. `JwtPass` repeats the missing-header check, logs in with the real password, keeps the token in a variable, and reads the subject from `/desk`. The full token does not reach stdout.

Try it yourself. Why is the last line of `JwtPass` not the token?

:::answer
The token includes the time, so the full text changes on every run. The program prints the subject, which is Meera in the claim. JwtGateTest checks the two dots and also that the body does not contain the sample key.
:::

## Common mistakes

- Treating authentication and authorization as one word. Login is who you are. `/desk` is what you may do.
- Pasting the token into the expected output. `iat` changes, so the full text cannot be locked.
- Printing the signing key. The sample key is not on stdout.
- Leaving CSRF on for a JSON API, so every POST becomes `403`. `403` means the caller is known and the action is still refused.
- Leaving `/login` authenticated, which closes the only way to get a token.
- Treating a missing bearer as optional. `/desk` with no token is `401`.

## Summary

- **Who.** A token is built when `Meera` and the password match. A wrong password is `401`.
- **What.** `/desk` runs when the bearer is valid. No token means `401`.
- **Subject.** The body of the successful call is `Meera`. The token is not printed.
- **Three 401s.** A missing header, a wrong password, and `not-a-token` are all in `JwtMiss`.
- **No session.** The chain is stateless. The key is a sample and it does not go to stdout.

The next chapter opens health on one path only, and one log line counts one request.

## Practice

1. Which calls produce the three lines of `JwtMiss`?

:::answer
The first is GET /desk with no Authorization header. The second is POST /login with the password nope. The third is GET /desk with Bearer not-a-token. All three statuses are 401. The body is not printed.
:::

2. Where does the subject in `JwtPass` come from?

:::answer
The login puts Meera in the subject claim. The desk method reads getSubject from the Jwt. The status is 200. The token does not go to stdout, because its text changes on every run.
:::

## Interview Q&A

:::qa
What is the difference between authentication and authorization?
---
Authentication checks the name. JwtPass matches Meera and the password, and only then builds a token. Authorization is the filter asking whether /desk has a valid bearer. With no token the status is 401, before the controller. The two belong together, and they are not one question. A wrong password is a failed authentication. After a valid token, the subject Meera is read inside the authorized call.
:::

:::qa
Why JWT instead of a session?
---
A session lives in the server's memory. The next instance does not know that cookie. A JWT stays with the client, and any instance can check the signature with the same key. A JWT is a signed token the client sends back so the server knows who they are. This sample sets the session policy to STATELESS. The trade-off is that the token is long, and expiry is a separate decision. Expiry is not printed here, because the test does not lock the token text.
:::

:::qa
Why is the whole token not the expected string?
---
The encoder stores the time, so the string changes on every run. JwtPass prints the subject, which is stable. JwtGateTest counts two dots and asserts that the response does not contain the sample key text. The status 200 and the body Meera are the contract. Do not put the key in a log.
:::

:::qa
When is the status 401, and when would it be 403?
---
In this chapter a missing token, a wrong password, and a bad bearer are all 401. 401 means the caller was not identified, or the token was rejected. 403 is for a caller who is identified and still may not do the action, such as changing another user's row. That rule is not in this sample. The filter requires an authenticated call. Login is permitAll, or the path to a token would itself stop on 401.
:::

:::qa
The key is in the sample. Why is it not a secret to print?
---
That string exists only so this chapter's encoder and decoder share one key. The program does not print it. The test checks that the login body does not contain that text. Do not keep this string in a production service. Load the real key from the environment, and never put it in the chapter output. JwtMiss and JwtPass stop at the status and the subject.
:::
