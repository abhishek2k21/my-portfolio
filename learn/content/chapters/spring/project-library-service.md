---
title: Project: Library service
slug: project-library-service
section: spring
description: Yeh service write pe signed token maangti hai, read khula rakhti hai, aur health dikhati hai.
tags: [capstone, jwt, health, crud]
template: concept
code: java
---

## Why it matters

Alag chapters mein token, health, validation, aur row alag the. Ek service unhe ek saath rakhti hai. Likhna band hai jab tak Meera ka token na ho. Padhna khula hai. Health balancer ke liye khula hai. Bina is split ke aap har call pe ek hi rule laga dete ho.

Interviewer yahi split maangta hai: write pe JWT, read pe nahi, blank name pe `400`, gayab id pe `404`. JWT woh signed token hai jo client wapas bhejta hai, taaki server jaan sake ki yeh kaun hai.

Asli job mein nayi row login maangti hai, purani row dikhana nahi maangta. `LibraryGate` `401`, login `200`, create `201`, phir GET `200` deta hai. `LibraryCheck` health `UP`, khali naam `400`, aur id `9` pe `404` deta hai. Slice test database nahi kholta. Poora test `LibraryWallTest` token aur health dono lock karta hai.

## Definition

Yeh service ek card ka API hai. Write pe signed token chahiye. Read aur health bina token ke hain. Galat body validation se rukti hai. Missing id milti nahi. DTO woh chhota object hai jo API ke paar jaata hai, table ki entity nahi.

Chhota example: POST `/cards` bina bearer `401` hai. Uske baad token ke saath wahi POST `201` aur `{"id":1,"name":"Meera","fee":40}` hai.

## How it works

### Likhna aur padhna

`SecurityFilterChain` `/login` aur `/actuator/health` ko `permitAll` karta hai. `permitAll` ka matlab bina token ke call chal sakti hai. `GET /cards/**` bhi `permitAll` hai. Baaki, yaani POST, `authenticated` hai. Isliye pehli POST bina header `401` hai, controller se pehle. `401` ka matlab pehchaan nahi bani. Login `Meera` aur `desk-40` pe `200` aur token deta hai. `desk-40` sample password hai. Token print nahi hota, kyunki uska time har run badalta hai. Agli POST `Authorization: Bearer` ke saath `201` hai. `201` ka matlab row ban gayi. Body view hai: id `1`, name `Meera`, fee `40`. GET `/cards/1` bina token `200` aur wahi JSON hai. Read ko token nahi chahiye. Yeh split jaan bujh kar hai.

Entity `GateRow` table mein rehti hai. `GateForm` request hai, `@NotBlank` naam pe. `@NotBlank` ka matlab naam ki string khali nahi ho sakti. `GateView` response hai. Service row banati hai aur view return karti hai. Controller entity return nahi karta. Id IDENTITY se `1` hai, kyunki yeh pehli insert hai aur memory H2 khali start hoti hai. IDENTITY ka matlab database agla number khud deta hai.

### Health, 400, 404

`LibraryCheck` alag process hai. Actuator health endpoint kholta hai. Endpoint woh URL hai jise client call karta hai. Health `200` hai aur body `{"groups":["liveness","readiness"],"status":"UP"}` hai. `liveness` ka matlab process zinda hai. `readiness` ka matlab process traffic le sakti hai. Phir login hota hai, token chhupa rehta hai, aur khali naam `""` POST hota hai. `@Valid` method se pehle rukta hai. Advice `400` aur `{"error":"name"}` deti hai. `400` ka matlab client ne galat body bheji. GET `/cards/9` `404` aur `{"error":"missing"}` hai, kyunki woh id hai hi nahi. `404` ka matlab id mili nahi. Missing pe token nahi chahiye, kyunki GET khula hai.

`LibrarySliceTest` `@WebMvcTest` hai, filters band, service stub. Slice sirf web layer hai, poora context nahi. Woh `201` aur wahi JSON expect karta hai, H2 ke bina aur token ke bina. Woh token rule check nahi karta. `LibraryWallTest` poora context hai: `401`, `201`, open GET, health string, `400`, aur `404`. Dono tests Maven pe chalte hain jab security aur actuator profiles on hon. Slice default test run mein hai.

| | write | read | health |
| --- | --- | --- | --- |
| Kya hai | Nayi card | Ek card dikhana | Process UP hai ya nahi |
| Syntax | POST `/cards` bearer ke saath | GET `/cards/{id}` | GET `/actuator/health` |
| Kab use karo | Jab row badalni ho | Jab slip dikhani ho | Jab balancer pooche |
| Speed ya memory | Ek insert | Ek find | Chhota JSON |
| Common pitfall | Bina token ke 201 expect karna | Read pe bhi 401 maangna | include=* se env khol dena |

Kaun sa chunoon? Write pe token. Read pe nahi, is sample mein. Health public, sirf status. Agar kal read bhi private karni ho, to GET ko authenticated kar dena. Abhi contract yeh split hai.

## Example

Pehle token rule aur ek card. Phir health aur do errors. Guess: `401`, `200`, `201`, view, `200`, view, phir health `200`, UP JSON, `400`, name, `404`, missing.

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

`LibraryGate` ki pehli line bina token ki POST hai. Login `200` hai. Create `201` hai. GET wahi card `200` hai. `LibraryCheck` health pehle hai, phir khali naam, phir id `9`. Token us file mein bhi print nahi hota. Dono processes alag H2 memory hain.

Line by line, `LibraryGate` pehle bina header POST karta hai, phir login, phir token ke saath POST, phir bina token GET. `LibraryCheck` pehle health padhta hai, phir login karke khali naam bhejta hai, phir id `9` GET karta hai. Advice `400` aur `404` likhti hai.

Khud try karo. GET `/cards/1` token ke bina `200` kyun hai?

:::answer
Chain GET /cards/** ko permitAll rakhti hai. POST anyRequest ke through authenticated hai. Isliye bina bearer ke POST 401 hai aur bina bearer ke GET 200 hai. Yeh sample ka split hai.
:::

## Common mistakes

- Read ko bhi authenticated kar dena, phir open GET `401` ho jaata hai.
- Token ko output mein chipka dena. Woh har run badalta hai.
- Health pe `include=*` laga dena. Env aur beans bahar aa jaate hain.
- Entity ko JSON bana dena. View mein id, name, aur fee hain.
- Slice test se yeh ummeed ki woh JWT check kare. Filters us test mein band hain.
- `create-drop` ko shared database pe laga dena. Yahan memory H2 hai.

## Summary

- **Write.** Bina token POST `401` hai. Login `200` hai aur token chhupa hai.
- **Card.** Token ke saath `201` hai, body id `1`, Meera, fee `40`.
- **Read.** GET bina token `200` hai aur wahi JSON hai.
- **Health.** `200` hai aur status `UP` hai, groups ke saath.
- **Errors.** Khali naam `400` aur `name` hai. Id `9` `404` aur `missing` hai.

Is course ka agla kaam isi service ko aur courses ke saath jodna hai. Abhi yahi stack kaafi hai: JPA, validation, advice, JWT, health, aur ek slice test.

## Practice

1. `LibraryGate` ki pehli aur teesri status lines kya hain?

:::answer
Pehli 401 hai, POST bina bearer ke. Beech mein login 200 hai. Teesri 201 hai, POST token ke saath, body id 1 name Meera fee 40. Uske baad GET 200 wahi body hai.
:::

2. `LibraryCheck` khali naam pe `400` tabhi kyun hai jab token ho?

:::answer
POST authenticated hai. Bina token ke validation tak pahunchte hi nahi, 401 aa jaata. Token ke baad @Valid khali naam rokta hai aur advice error name deti hai. GET 9 ko token nahi chahiye, woh 404 missing hai.
:::

## Interview Q&A

:::qa
Write pe JWT aur read pe nahi, kyun?
---
Nayi card database badalti hai, isliye pehchaan chahiye. JWT woh signed token hai jo client wapas bhejta hai. LibraryGate bina token POST pe 401 deta hai. Purani card dikhana is sample mein khula hai, GET 200 hai bina bearer ke. Health bhi khula hai, balancer ke liye. Yeh choice hai, universal rule nahi. Kal GET ko authenticated kar sakte ho. Abhi contract yahi split hai, aur test use lock karta hai.
:::

:::qa
Slice test aur LibraryWallTest alag kya check karte hain?
---
LibrarySliceTest WebMvcTest hai, filters band, service stub. Woh 201 aur JSON id 1 Meera fee 40 expect karta hai, bina H2 aur bina token. LibraryWallTest poora context hai. Woh 401, phir 201, open GET, health UP string, 400 name, aur 404 missing check karta hai. Slice token rule nahi dekhta. Poora test dekhta hai.
:::

:::qa
Id 1 har run pe wahi kyun hai?
---
H2 memory khali start hoti hai. Pehli insert IDENTITY se 1 hai. LibraryGate ek hi POST karta hai jo save hoti hai. Doosra process LibraryCheck card save nahi karta, kyunki blank request 400 pe rukti hai. GET 9 missing hai. Token ka text lock nahi hai. Id lock hai.
:::

:::qa
Health is service mein public kyun hai?
---
Actuator health endpoint kholta hai, aur include list sirf health hai. Body groups aur status UP hai, cards nahi. LibraryCheck woh string print karta hai. Info aur metrics is program ki calls mein nahi hain, aur exposure unhe kholta nahi. Balancer bina token ke yahi path padhta hai. Env ya beans yahan nahi hai.
:::

:::qa
Advice 400 aur 404 ko alag kyun rakhti hai?
---
Khali naam MethodArgumentNotValidException hai, field name, status 400. Gayab id MissingGate hai, status 404, error missing. Dono JSON ek shape hai, error field. Status alag hai. Boot ka timestamp JSON nahi aata, kyunki dono handlers hain. LibraryCheck dono lines print karta hai.
:::
