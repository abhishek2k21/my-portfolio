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

Library API ab tak khuli hai. Koi bhi POST kar sakta hai. Likhne se pehle pata hona chahiye kaun hai, aur uske baad kya karne ki ijaazat hai. Bina is check ke har caller row badal sakta hai.

Interviewer authentication aur authorization alag maangta hai, phir ek signed token, aur missing token pe `401`. Authentication ka matlab kaun ho. Authorization ka matlab yeh kaam kar sakte ho ya nahi.

Asli job mein pehle login hota hai, phir likhne wali call chalti hai. Password aur signing key page pe print nahi hote. `JwtMiss` teen baar `401` deta hai. `JwtPass` pehle `401`, phir login `200`, phir `/desk` `200` aur subject `Meera`.

## Definition

JWT woh signed token hai jo client wapas bhejta hai, taaki server jaan sake ki yeh kaun hai. Signed ka matlab token pe ek signature hai jo key se banta hai. Server us signature ko check karta hai. Woh login ki yaad apne paas nahi rakhta.

Chhota example: bina header ke GET `/desk` `401` hai. Sahi login ke baad wahi GET subject `Meera` lautata hai.

## How it works

### Do sawal

Login pe naam `Meera` aur password `desk-40` milte hain to server token banata hai. Yeh authentication hai. Galat password pe method `401` deti hai aur token nahi banta. `401` ka matlab pehchaan nahi bani. `JwtMiss` ki doosri line yahi hai. Token milne ke baad `/desk` tabhi chalta hai jab signature sahi ho. Yeh authorization hai: bina token wali request andar nahi aati. Role abhi ek hi hai, logged-in. Alag role, jaise sirf ek user fee badle, baad ka rule hai. Is chapter ka contract status aur subject hai.

`SecurityFilterChain` bean hai. Bean woh object hai jo Spring banata hai. CSRF band hai, kyunki yeh browser form nahi hai, JSON API hai. CSRF woh check hai jo doosri site ke form ko aapke login se rokta hai. Session `STATELESS` hai. Session ka matlab server login ke baad yaad rakhe. `STATELESS` ka matlab woh yaad nahi rakhta. Har request apna token laati hai. `/login` `permitAll` hai, matlab bina token ke chal sakta hai. Baaki `authenticated` hain. `oauth2ResourceServer` JWT ko padhta hai. Decoder wahi key use karta hai jo encoder use karta hai.

### Token

Key sample string hai, `HmacSHA256` ke liye kaafi lambi. `HmacSHA256` woh tarika hai jis se key signature banati hai. Key `System.out` pe nahi jaati. `JwtGateTest` assert karta hai ki login body mein key ka text nahi hai, aur token mein do dots hain. Do dots ka matlab teen hisse: header, payload, signature. Header type batata hai. Payload claims rakhta hai, jaise subject. Signature check hai.

`JwtPass` token print nahi karta, kyunki `iat` har run badalta hai. `iat` woh time hai jab token bana. Woh subject print karta hai. `@AuthenticationPrincipal Jwt` se `getSubject()` `Meera` hai, wahi naam jo login ne claim mein rakha.

Bina `Authorization` ke filter `401` deta hai, controller chalne se pehle. `Bearer not-a-token` bhi `401` hai, kyunki signature verify nahi hoti. `Bearer` woh shabd hai jo header mein token se pehle aata hai. `JwtMiss` teeno cases status print karta hai, body nahi, taaki Boot ka error text contract na bane.

Resource-server starter classpath pe hai, isliye Boot khud ek random user password generate karke stdout pe nahi likhta. Sample khud user check karta hai. Database is file mein isliye hai kyunki yahi module JPA rakhta hai. Is chapter ki koi row nahi padhi jaati. H2 properties context ko start karne deti hain. H2 memory ka chhota database hai.

Maven `JwtGateTest` yahi do raste chalata hai: teen `401`, aur signed token se subject `Meera`. Test secret print nahi karta.

| | Session | JWT |
| --- | --- | --- |
| Kya hai | Server ke paas login ki yaad | Signed text jo client rakhata hai |
| Syntax | Cookie, `HttpSession` | `Authorization: Bearer` aur `JwtEncoder` |
| Kab use karo | Ek hi server, browser form | Kai instances, mobile aur API |
| Speed ya memory | Session store har login | Token verify, store nahi, lekin token lamba hai |
| Common pitfall | Doosri machine pe session nahi milta | Key print kar dena, ya `iat` ko test mein lock karna |

Kaun sa chunoon? Is API ke liye JWT, kyunki agla instance bhi wahi key se verify kar sakta hai. Session tab, jab ek hi process browser ko cookie de. Yahan session band hai. Key sample hai, production secret nahi. Use env se lao, chapter mein mat chhapo.

## Example

Pehle teen refusal. Phir ek sahi login jiska token chhupa rehta hai. Guess: `401` teen baar, phir `401`, `200`, `200`, `Meera`.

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

`JwtMiss` ki pehli line bina header ke `/desk` hai. Doosri galat password ka login hai. Teesri `Bearer not-a-token` hai. `JwtPass` pehle wahi bina header wala `401` hai. Login `200` hai, token variable mein rehta hai. Agli GET us header ke saath `200` hai aur body subject `Meera` hai. Password source mein hai taaki sample chale. Output mein password aur key nahi hain.

Line by line, `JwtMiss` teen requests bhejta hai aur sirf status print karta hai. `JwtPass` pehle wahi missing header check karta hai, phir sahi password se login karta hai, token variable mein rakhta hai, aur `/desk` pe subject padhta hai. Poora token stdout pe nahi aata.

Khud try karo. `JwtPass` ki aakhri line token kyun nahi hai?

:::answer
Token mein time hota hai, isliye poora text har run badalta hai. Program subject print karta hai, jo claim mein Meera hai. JwtGateTest token ke do dots check karta hai aur yeh bhi ki body mein sample key nahi hai.
:::

## Common mistakes

- Authentication aur authorization ko ek hi shabd samajhna. Login kaun hai. `/desk` kya kar sakta hai.
- Token ko expected output mein chipka dena. `iat` badalta hai, isliye poora text lock nahi hota.
- Signing key ko `println` kar dena. Sample key bhi stdout pe nahi hai.
- CSRF on rakhna JSON API pe, phir har POST `403` ho jata hai. `403` ka matlab pehchaan ho chuki hai aur kaam mana hai.
- `/login` ko authenticated rakh dena, phir token lene ka rasta hi band ho jaata hai.
- Missing bearer ko optional samajhna. Bina token ke `/desk` `401` hai.

## Summary

- **Kaun.** Login `Meera` aur password match pe token banta hai. Galat password `401` hai.
- **Kya.** `/desk` tab chalta hai jab bearer sahi ho. Bina token `401` hai.
- **Subject.** Sahi call ki body `Meera` hai. Token print nahi hota.
- **Teen 401.** Missing header, galat password, aur `not-a-token` teeno `JwtMiss` mein hain.
- **Session nahi.** Chain stateless hai. Key sample hai aur stdout pe nahi jaati.

Agla chapter health ko sirf ek path pe kholta hai, aur ek log line ek request ginati hai.

## Practice

1. `JwtMiss` ki teen lines kis call se aati hain?

:::answer
Pehli GET /desk bina Authorization ke. Doosri POST /login password nope ke saath. Teesri GET /desk Bearer not-a-token ke saath. Teeno status 401 hain. Body print nahi hoti.
:::

2. `JwtPass` subject kahan se aata hai?

:::answer
Login claim mein subject Meera rakhta hai. Desk method Jwt se getSubject padhti hai. Status 200 hai. Token stdout pe nahi aata, kyunki uska text har run badalta hai.
:::

## Interview Q&A

:::qa
Authentication aur authorization mein farq kya hai?
---
Authentication naam check karti hai. JwtPass login pe Meera aur password match karta hai, tab token banta hai. Authorization filter dekhta hai ki /desk ke liye valid bearer hai ya nahi. Bina token ke 401 hai, controller se pehle. Dono ek saath hain, lekin ek hi sawal nahi. Galat password authentication fail hai. Sahi token ke baad subject Meera authorization ke andar padha jaata hai.
:::

:::qa
Session ki jagah JWT kyun?
---
Session server ki memory mein rehti hai. Doosri instance us cookie ko nahi jaanti. JWT client ke paas rehta hai aur koi bhi instance wahi key se signature check karti hai. JWT woh signed token hai jo client wapas bhejta hai. Is sample mein session STATELESS hai. Trade-off yeh hai ki token lamba hai aur expire alag se sochna padta hai. Yahan expire print nahi hota, kyunki hum token ka text lock nahi karte.
:::

:::qa
Token ko test mein poora string kyun nahi likhte?
---
Encoder time rakhta hai, isliye string har run badalti hai. JwtPass subject print karta hai, jo stable hai. JwtGateTest do dots ginata hai aur yeh assert karta hai ki response mein sample key ka text nahi hai. Status 200 aur body Meera contract hain. Key ko log mein mat daalo.
:::

:::qa
401 kab aata hai, 403 kab?
---
Is chapter mein missing token, galat password, aur kharab bearer teeno 401 hain. 401 ka matlab pehchaan nahi bani, ya token reject hua. 403 tab hota jab pehchaan ho chuki ho aur phir bhi kaam mana ho, jaise koi aur user ki row badalna. Yahan woh rule nahi hai. Filter authenticated maangta hai. Login permitAll hai, warna token ka rasta hi 401 pe atak jaata.
:::

:::qa
Key sample mein hai, phir bhi secret kyun nahi?
---
Woh string sirf is chapter ke sign ke liye hai, taaki encoder aur decoder ek hon. Program use print nahi karta. Test check karta hai ki login body mein woh text na aaye. Production mein yahi string mat rakhna. Env se lao, aur chapter ke output mein kabhi mat daalna. JwtMiss aur JwtPass dono status aur subject tak rehte hain.
:::
