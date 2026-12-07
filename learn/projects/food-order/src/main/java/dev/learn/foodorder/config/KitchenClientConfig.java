package dev.learn.foodorder.config;

import java.time.Duration;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.web.client.RestClient;

@Configuration
public class KitchenClientConfig {

    @Bean
    RestClient kitchenClient() {
        SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(Duration.ofMillis(200));
        factory.setReadTimeout(Duration.ofMillis(500));
        return RestClient.builder()
                .baseUrl("http://127.0.0.1:9")
                .requestFactory(factory)
                .build();
    }
}
