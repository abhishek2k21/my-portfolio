---
title: Project: Library service
slug: project-library-service
section: spring
description: Capstone service: poora CRUD pagination ke saath, exp wala JWT, roles, BCrypt aur ProblemDetail errors.
tags: [capstone, jwt, crud, pagination]
template: concept
code: java
---

## Why it matters

Analogy pehle: library ka desk. Koi bhi aakar shelf par rakhi kitaabein dekh sakta hai, iske liye ID card nahi chahiye. Par nayi card banana ya card phaadna desk wale ka kaam hai, aur card phaadna sirf senior desk wala kar sakta hai. Is service mein wahi rule hai: padhna khula hai (token nahi chahiye — par token bheja hai to woh valid hona chahiye), likhna token ke saath, delete sirf ADMIN.

Ab tak ke chapters alag-alag the: chapter 23 mein CRUD, 25 mein JWT, 26 mein health, 27 mein Docker. Capstone un sab ko ek service mein jodta hai. Interviewer yahi poora flow maangta hai: login, token, create par `201` aur `Location`, list par pagination, galat role par `403`, gayab id par `404`.

Ek baat chapter 25 se aage badhi hai aur wahi sahi model hai: token hamesha ke liye nahi hota. Har token mein `exp` claim hai, 15 minute mein woh mar jaata hai. Password plain text mein compare nahi hota, BCrypt hash se match hota hai. Signing secret code mein nahi, environment se aata hai.

## Definition

Yeh capstone ek card API hai: create, list with pagination, read one, update aur delete. Read aur health bina token ke hain, par `permitAll` sirf bina-token wale case ko cover karta hai: expire ya invalid Bearer token bheja to Bearer filter use authorization check hone se pehle hi `401` se reject kar deta hai, `permitAll` endpoint par bhi. Create aur update ke liye valid JWT chahiye, delete ke liye ADMIN role chahiye. Is API ke chaaron error — `400`, `401`, `403`, `404` — ek hi shape mein aate hain, `ProblemDetail` (`title`, `status`, `detail`; validation mein `fields` bhi), taaki client ko har jagah alag JSON na parse karna pade. Dhyaan do: `401` aur `403` apne aap ProblemDetail nahi bante, unke liye security chain mein khaas handler lagane padte hain, jo aage code mein dikhenge.

Chhota example: bina token `POST /cards` par `401`, Meera ke token se wahi POST `201` aur `Location: /cards/1`, aur Ravi ke MEMBER token se `DELETE` par `403`.

## How it works

### Dependencies

Course Boot 4.2.0 par hai, interview baseline 3.x hai. Security ke do starter hain: ek filter chain ke liye, ek JWT decode karne ke liye. Poora pom neeche hai, copy-paste ke liye taiyaar; version parent deta hai, isliye starter par version nahi likha.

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

Boot 3.x mein kuch naam alag hain, sab nahi. Yeh kehna galat hai ki sirf web ka naam badla hai: JWT wala starter aur test starter bhi badle hain. Galat naam wala pom Maven mein fail hota hai:

| Kaam | Boot 4.2.0 (course) | Boot 3.x (interview) |
| --- | --- | --- |
| Web | `spring-boot-starter-webmvc` | `spring-boot-starter-web` |
| JWT resource server | `spring-boot-starter-security-oauth2-resource-server` | `spring-boot-starter-oauth2-resource-server` |
| Test | `spring-boot-starter-webmvc-test`, `-data-jpa-test`, `-security-test` | `spring-boot-starter-test` + `org.springframework.security:spring-security-test` |
| Security, JPA, validation, actuator | `spring-boot-starter-security`, `-data-jpa`, `-validation`, `-actuator` | wahi naam |

### Entity, DTO aur repository

Entity table ki row hai, DTO API ke paar jaane wala chhota object hai, chapter 22 ki tarah. `jakarta.*` hi use hota hai, purana `javax.*` nahi. `CardForm` par validation hai: naam blank nahi, fee negative nahi.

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

### Service: poora CRUD

List mein `Pageable` aata hai, jisme page number, size aur sort hota hai. Jawab mein sirf list nahi, total count bhi jaata hai, warna client ko pata nahi chalega ki agla page hai ya nahi. Update mein `@Transactional` hai aur entity badalte hi dirty checking database mein likh deti hai, chapter 21 ki tarah alag `save` nahi chahiye.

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

### Controller: status aur Location

Create par `201` ke saath `Location` header jaata hai, jo nayi row ka URL hai. Yeh chapter 11 ka rule hai: `201` matlab bana, aur kahan bana woh `Location` batata hai. Delete par `204` hai, matlab kaam ho gaya aur body khali hai.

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

### Security: exp, roles, BCrypt, secret env se

Yeh hissa sabse zaroori hai. Chaar rule hain. Ek, signing secret `library.jwt-secret` property se aata hai, jo chapter 27 ke Compose mein `LIBRARY_JWT_SECRET` environment variable se bharta hai. Code mein koi secret string nahi hai, aur 32 byte se chhota secret app ko start hi nahi hone deta. Do, password BCrypt hash mein rakha hai: login par `passwords.matches` hash se compare karta hai, plain password kahin store nahi hota. Teen, token mein `issuedAt` aur `expiresAt` dono hain, 15 minute baad decoder use reject kar deta hai aur `401` aata hai. Yeh rejection Bearer filter mein hota hai, authorization se pehle, isliye expire (ya invalid) token bhejne par `permitAll` endpoint — `GET /cards`, `/login`, health — par bhi `401` aata hai; `permitAll` sirf bina-token wali request ko jaane deta hai. Chaar, token ke `roles` claim se `ROLE_ADMIN` ya `ROLE_MEMBER` authority banti hai, aur `@PreAuthorize` delete ko sirf ADMIN tak rakhta hai.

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

`401` aur `403` ka farq yahin dikhta hai. Protected endpoint par token hi nahi hai, ya kahin bhi expire token hai, to `401`: pehchaan nahi bani. Token sahi hai par role chhota hai to `403`: pehchaan bani, par ijaazat nahi. Ravi ka delete `403` hai, isiliye. Dhyaan do: `permitAll` kharab token ko ignore nahi karta. Bina token `GET /cards` par `200` aata hai, par wahi GET expire token ke saath bhejo to `401`, kyunki Bearer filter bheje gaye token ko authorization ke `permitAll` faisle se pehle authenticate karta hai; client ko expire token hataana padega ya dobara login karna padega. Dono ka body `ProblemDetail` hai, wahi fields ke saath (`title`, `status`, `detail`, Boot 4 par `type` nahi), par sirf isliye ki chain mein `problemEntryPoint` aur `problemDeniedHandler` lage hain. Galat password par login bhi wahi shape deta hai.

Users yahan do hain aur unke password environment se aate hain. Asli app mein users database table mein hote hain, hash wahan rakha hota hai. Refresh token is chapter mein nahi hai: token expire ho to dobara login, yahi scope hai.

### Errors: ProblemDetail

Is API ke chaaron error ek shape mein hain: `title`, `status`, `detail` — `type` field nahi hai. Boot 4.2.0 par advice wala `ProblemDetail` default `type` nahi bhejta, isliye haath se likhe `401`/`403` handler ko bhi woh nahi likhna chahiye; haath se jod doge to unki shape `400`/`404` se alag ho jaayegi. (Boot 3.x interview baseline: advice wale body mein default `type` field bhi aata tha.) Validation error mein `fields` bhi jaata hai, taaki client bata sake ki kaun sa field galat hai. Content type `application/problem+json` hai.

Par sach yeh hai: yeh shape apne aap nahi banti, aur do jagah se banti hai. `400` aur `404` controller tak pahunche hue error hain, unhe neeche wala `@RestControllerAdvice` pakadta hai. `401` aur `403` security filter chain mein bante hain, controller se pehle, isliye advice unhe kabhi dekh hi nahi paata. Handler na lagao to unka body khali aata hai, ProblemDetail nahi. Isiliye upar `SecurityConfig` mein `AuthenticationEntryPoint` (401 ke liye) aur `AccessDeniedHandler` (403 ke liye) bilkul wahi fields (`title`/`status`/`detail`, `type` nahi) haath se likhte hain. Dono jagah milkar hi chaaron error ek shape mein aate hain.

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

| Call | Token | Role | Jawab |
| --- | --- | --- | --- |
| `GET /cards`, `GET /cards/1` | koi nahi, ya valid wala | koi bhi | `200`, page ya ek card; expire/invalid token bheja to `401` (Bearer filter `permitAll` se pehle chalta hai) |
| `POST /cards`, `PUT /cards/1` | chahiye | MEMBER ya ADMIN | `201` plus `Location`, ya `200` |
| `DELETE /cards/1` | chahiye | sirf ADMIN | `204`, MEMBER ko `403` ProblemDetail (denied handler se) |
| Koi bhi write bina token, ya koi bhi request expire/invalid token ke saath (`permitAll` GET bhi) | nahi hai / expire / invalid | - | `401`, ProblemDetail (entry point se) |
| Blank naam, gayab id | sahi token | koi bhi | `400` ya `404`, ProblemDetail |

Kaun sa chunoon? Read khula rakhna is sample ka faisla hai, universal rule nahi. Khula matlab token zaroori nahi, yeh nahi ki kharab token ignore hoga: bheja gaya expire/invalid token `permitAll` read par bhi `401` dega. Asli library mein read bhi private ho to `GET` ko `authenticated` kar do, baaki kuch nahi badlega.

## Example

App chapter 27 ke Compose se chal raha hai. Password tumhare `.env` wale hain, isliye demo mein woh variable se aate hain, yahan likhe nahi hain. Token bhi print nahi hota, variable mein rehta hai.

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

Line by line: pehli POST bina token `401` hai, controller tak gayi hi nahi, aur uska body entry point wala ProblemDetail hai, khali nahi. Login ke baad create `201` hai aur `Location: /cards/1` nayi row ka pata hai. List mein page ki jaankari saath hai. PUT fee 40 se 55 karta hai. Ravi login to kar sakta hai, par delete par `403` ProblemDetail hai kyunki woh MEMBER hai. Meera ADMIN hai, uska delete `204` hai. Uske baad wahi id GET karne par `404` ProblemDetail hai, aur blank naam par `400` ProblemDetail jisme `fields` mein `name` hai. Dikhaye gaye chaaron error body mein wahi fields hain — `title`, `status`, `detail`, `type` nahi (`400` mein `fields` extra) — Boot 4 advice wali shape se milte hue.

Do chhote plain-Java program isi service ke do hisaab model karte hain: 15 minute wala token expiry, aur pagination ka page hisaab. Yeh Spring ya JWT library nahi chalate; asli proof upar wala curl flow hai. Guess: `true` phir `false`, phir `3` aur `5`.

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

Khud try karo, naya input: token 10:00 par bana. 10:16 par wahi token `POST /cards` mein aur `GET /cards` mein bheja. Dono ka jawab kya hoga?

:::answer
Dono par `401` ProblemDetail aayega. Token mein `exp` claim 15 minute par hai, aur Bearer filter expire hue token ko — signature sahi ho tab bhi — authorization check hone se pehle reject kar deta hai, isliye GET par `permitAll` use nahi bachaata; entry point wahi shape likhta hai. `permitAll` sirf bina-token wale case mein kaam aata hai: wahi GET bilkul bina token bhejo to `200` aayega. Isliye client ko read ke liye expire token hataana padega, aur POST ke liye dobara login karke naya token lena padega. Yahi wajah hai ki token chori ho bhi jaaye to woh hamesha kaam nahi karta.
:::

## Common mistakes

- Token bina `exp` ke banana — bina expiry wala token chori ho jaaye to hamesha chalta rehta hai — ya password plain text mein rakhna ya `equals` se compare karna, aur signing secret code mein likh dena. BCrypt hash rakho aur `matches` se check karo; secret environment se aana chahiye, aur chhota secret app ko rokna chahiye.
- Create par sirf `200` dena aur `Location` bhool jaana, ya list mein poori table bina pagination ke bhej dena. Sahi jawab `201` plus nayi row ka URL hai; list mein `Pageable` do, total count saath bhejo.
- `401` aur `403` ko ek samajhna, ya `@RestControllerAdvice` se unka ProblemDetail expect karna. Pehchaan nahi bani to `401`, ijaazat nahi hai to `403`; woh filter chain mein bante hain, advice tak jaate hi nahi, isliye `AuthenticationEntryPoint` aur `AccessDeniedHandler` lagana padta hai, warna body khali aata hai.
- Yeh samajhna ki `permitAll` expire ya invalid token ko ignore kar deta hai. Nahi karta: Bearer filter bheje gaye kharab token ko authorization se pehle `401` se reject karta hai, `permitAll` endpoint par bhi. `permitAll` sirf bina-token wala case cover karta hai.
- Boot 4 par `401`/`403` body mein haath se `type` field likh dena. Wahan advice wala `ProblemDetail` default `type` nahi bhejta, isliye haath wali body mein bilkul `title`/`status`/`detail` hi hona chahiye, warna chaaron error ek shape ke nahi rahenge.
- Boot 4 ke starter naam Boot 3 ke pom mein daalna, ya ulta. `spring-boot-starter-security-oauth2-resource-server` Boot 4 ka naam hai; Boot 3 mein woh `spring-boot-starter-oauth2-resource-server` hai, aur web aur test starter ke naam bhi alag hain.

## Summary

- **CRUD.** Create `201` plus `Location`, list pagination ke saath, update PUT, delete `204`.
- **Token.** `exp` claim ke saath 15 minute ka JWT, secret environment se, 32 byte se chhota secret reject. Expire/invalid token `permitAll` endpoint par bheja tab bhi `401` (Bearer filter authorization se pehle chalta hai); `permitAll` sirf bina-token wala case cover karta hai.
- **Password.** BCrypt hash, `matches` se check, plain password kahin store nahi.
- **Roles.** `roles` claim se authority, `@PreAuthorize` se delete sirf ADMIN, MEMBER ko `403`.
- **Errors.** Chaaron error `400`/`401`/`403`/`404` ek hi `ProblemDetail` shape mein — wahi fields `title`/`status`/`detail`, Boot 4 par `type` nahi, validation mein `fields` extra: `400`/`404` advice se, `401`/`403` security handler se bilkul wahi fields likh kar.

Agla aur aakhri chapter 29 microservices hai: jab ek service kai services ban jaati hai to call, retry aur data ka kya hota hai.

## Practice

1. Naya input: teesra user `sana` MEMBER role ke saath jodo, password environment se. Uska token `PUT /cards/2` aur `DELETE /cards/2` par kya dega?

:::answer
PUT chalega aur `200` dega, kyunki update ke liye sirf authenticated hona chahiye. DELETE par `403` ProblemDetail aayega, kyunki `@PreAuthorize` sirf ADMIN ko ijaazat deta hai aur denied handler wahi shape likhta hai. Sana ko users map mein BCrypt hash ke saath jodna hoga, password env variable se aayega.
:::

2. Naya input: list mein 25 cards hain aur client `GET /cards?page=2&size=10` maangta hai. `content` mein kitne card honge aur `totalPages` kya hoga?

:::answer
Page ginati 0 se shuru hoti hai, to page 2 teesra page hai. Pehle do page mein 20 card gaye, is page mein bache 5 card honge. `totalElements` 25 aur `totalPages` 3 hoga.
:::

## Interview Q&A

:::qa
JWT mein exp claim kyun zaroori hai?
---
Bina `exp` wala token bina expiry ke hota hai, aur chori ho jaaye to hamesha chalta rehta hai. Hamare token mein `expiresAt` 15 minute par hai, uske baad Bearer filter use authorization se pehle reject karke `401` deta hai — expire token bheja ho to `permitAll` endpoint par bhi; `permitAll` sirf bina-token wali request ko jaane deta hai. Chhoti umar ka token hi surakshit token hai.
:::

:::qa
Password kaise store karte ho?
---
Password kabhi plain text mein nahi rakhta, BCrypt hash rakhta hoon. Login par `passwords.matches` diye gaye password ko hash se compare karta hai. Database leak ho bhi jaaye to asli password nahi milta.
:::

:::qa
401 aur 403 mein farq kya hai?
---
`401` matlab pehchaan nahi bani: token nahi hai, galat hai ya expire ho gaya hai. `403` matlab pehchaan bani par ijaazat nahi hai, jaise MEMBER ka delete. Hamari service mein bina token POST `401` hai, expire token `permitAll` GET par bheja tab bhi `401` hai kyunki Bearer filter authorization se pehle chalta hai, aur Ravi ka delete `403` hai. Dono ka body ProblemDetail hai, advice wale error ke wahi fields ke saath (`title`/`status`/`detail`, Boot 4 par `type` nahi), par advice se nahi: woh filter chain mein bante hain, isliye humne `AuthenticationEntryPoint` aur `AccessDeniedHandler` lagaye hain jo bilkul wahi fields likhte hain.
:::

:::qa
Create par 201 ke saath Location kyun bhejte ho?
---
`201` batata hai ki nayi row ban gayi, aur `Location` header us row ka URL deta hai, jaise `/cards/1`. Client ko id body se khodna nahi padta, woh seedha us URL ko GET kar sakta hai. Yeh REST ka standard contract hai.
:::

:::qa
Boot 3 aur Boot 4 mein starter ke naam kya alag hain?
---
Teen naam badle hain. Web: Boot 4 mein `spring-boot-starter-webmvc`, Boot 3 mein `spring-boot-starter-web`. JWT resource server: Boot 4 mein `spring-boot-starter-security-oauth2-resource-server`, Boot 3 mein `spring-boot-starter-oauth2-resource-server`. Test: Boot 4 mein alag-alag test starter hain, Boot 3 mein ek `spring-boot-starter-test` tha. Security, JPA, validation aur actuator ke naam dono mein wahi hain.
:::
