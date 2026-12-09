package dev.learn.library;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.assertEquals;

@SpringBootTest
class JpaLibraryTests {

    @Autowired
    CardRepo cards;

    @Test
    void saveMeera() {
        cards.deleteAll();
        cards.save(new CardRow("Meera", 40));
        CardRow row = cards.findByName("Meera").orElseThrow();
        assertEquals("Meera", row.getName());
        assertEquals(40, row.getFee());
    }
}
