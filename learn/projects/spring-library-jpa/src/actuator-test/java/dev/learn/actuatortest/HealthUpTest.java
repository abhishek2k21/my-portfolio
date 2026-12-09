package dev.learn.actuatortest;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.junit.jupiter.api.Test;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;

import static org.junit.jupiter.api.Assertions.assertEquals;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, classes = HealthUpTest.App.class, properties = {
        "spring.main.banner-mode=off",
        "logging.level.root=OFF",
        "spring.main.log-startup-info=false",
        "management.endpoints.web.exposure.include=health",
        "management.endpoint.health.show-details=never"
})
public class HealthUpTest {

    @LocalServerPort
    int port;

    @Test
    void healthIsUpAndOtherEndpointsStayClosed() throws Exception {
        // Only /actuator/health is exposed. info and metrics stay closed.
        HttpClient http = HttpClient.newHttpClient();
        HttpResponse<String> health = get(http, "/actuator/health");
        assertEquals(200, health.statusCode());
        assertEquals("{\"groups\":[\"liveness\",\"readiness\"],\"status\":\"UP\"}", health.body());
        assertEquals(404, get(http, "/actuator/info").statusCode());
        assertEquals(404, get(http, "/actuator/metrics").statusCode());
    }

    private HttpResponse<String> get(HttpClient http, String path) throws Exception {
        return http.send(HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + path)).build(), HttpResponse.BodyHandlers.ofString());
    }

    @SpringBootApplication
    static class App {
    }
}
