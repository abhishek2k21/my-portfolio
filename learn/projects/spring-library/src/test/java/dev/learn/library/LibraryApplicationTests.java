package dev.learn.library;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.assertEquals;

@SpringBootTest
class LibraryApplicationTests {

    @Autowired
    Fee fee;

    @Test
    void messFeeIsForty() {
        assertEquals(40, fee.price());
    }
}
