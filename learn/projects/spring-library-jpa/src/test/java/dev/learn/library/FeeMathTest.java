package dev.learn.library;

import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import static org.junit.jupiter.api.Assertions.assertEquals;

public class FeeMathTest {

    @Test
    void stubbedFeeIsForty() {
        // A stub returns Meera's fee without a database
        CardRepo cards = Mockito.mock(CardRepo.class);
        Mockito.when(cards.findByName("Meera")).thenReturn(Optional.of(new CardRow("Meera", 40)));
        assertEquals(40, cards.findByName("Meera").orElseThrow().getFee());
    }
}
