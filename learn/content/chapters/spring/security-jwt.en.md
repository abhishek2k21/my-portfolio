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

The API is still open. Anyone can POST. A write has to know who you are before it runs, and then whether you may do that write. Without the check, every caller can change a row.

An interviewer separates authentication from authorization, then wants a signed token and a `401` when the token is missing. Authentication asks who you are. Authorization asks whether you may do this action.

Where you'll see this in a real job: a login runs first, and the write runs after it. The password and the signing key are not printed. `JwtMiss` returns `401` three times. `JwtPass` returns `401`, then login `200`, then `/desk` `200` and the subject `Meera`.

## Definition

A JWT is a signed token the client sends back so the server knows who they are. Signed means the token carries a signature made with a key. The server checks that signature. It does not store a memory of the login.

A tiny example: GET `/desk` with no header is `401`. After a real login, that same GET returns the subject `Meera`.

## How it works

### Two questions

If the login name is `Meera` and the password is `desk-40`, the server builds a token. That is authentication. A wrong password returns `401` and no token. `401` means the caller was not identified. That is the second line of `JwtMiss`. After a token exists, `/desk` runs only when the signature checks. That is authorization: a request with no token does not enter. There is one role here, logged-in. A second role, such as only one user changing a fee, is a later rule. This chapter's contract is the status and the subject.

The `SecurityFilterChain` is a bean. A bean is the object Spring creates. CSRF is off, because this is a JSON API, not a browser form. CSRF is the check that stops another site's form from using your login. The session policy is `STATELESS`. A session means the server remembers the login. `STATELESS` means it does not. Each request carries its own token. `/login` is `permitAll`, so it can run with no token. Everything else is `authenticated`. `oauth2ResourceServer` reads the JWT. The decoder uses the same key as the encoder.

### The token

The key is a sample string, long enough for `HmacSHA256`. `HmacSHA256` is the way the key builds the signature. The key is not written to `System.out`. `JwtGateTest` asserts that the login body does not contain the key text, and that the token has two dots. Two dots mean three parts: header, payload, and signature. The header names the type. The payload holds the claims, such as the subject. The signature is the check.

`JwtPass` does not print the token, because `iat` changes on every run. `iat` is the time the token was built. The program prints the subject. `@AuthenticationPrincipal Jwt` and `getSubject()` return `Meera`, the name the login put in the claim.

With no `Authorization` header, the filter returns `401` before the controller runs. `Bearer not-a-token` is also `401`, because the signature does not verify. `Bearer` is the word that comes before the token in the header. `JwtMiss` prints only the three statuses, not the bodies, so Boot's error text does not become the contract.

The resource-server starter is on the classpath, so Boot does not invent a random user password and write it to stdout. The sample checks the user itself. The database properties are in this file because this module also has JPA. This chapter does not read a row. The H2 properties let the context start. H2 is a small database in memory.

Maven runs `JwtGateTest` on the same two paths: three `401`s, and a signed token whose subject is `Meera`. The test does not print the secret.

| | Session | JWT |
| --- | --- | --- |
| What it is | The server remembers the login | Signed text the client keeps |
| Syntax | A cookie and `HttpSession` | `Authorization: Bearer` and `JwtEncoder` |
| When to use | One server and a browser form | Many instances, a phone, or an API |
| Speed or memory | A session store for each login | Verify the token, store nothing, but the token is long |
| Common pitfall | The next machine does not know the session | Printing the key, or locking `iat` in a test |

Which one should you pick? JWT for this API, because the next instance can verify with the same key. A session when one process hands a browser a cookie. The session here is off. The key is a sample, not a production secret. Load a real one from the environment, and do not print it in the chapter.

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
