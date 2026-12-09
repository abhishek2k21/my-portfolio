package dev.learn.library;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class LibraryApplication {

    public static void main(String[] args) {
        // the chapter programs start their own small contexts
        SpringApplication.run(LibraryApplication.class, args);
    }
}
