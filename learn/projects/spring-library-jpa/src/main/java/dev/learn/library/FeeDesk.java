package dev.learn.library;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class FeeDesk {

    private final CardRepo cards;

    public FeeDesk(CardRepo cards) {
        this.cards = cards;
    }

    @GetMapping("/fee")
    public int fee() {
        return cards.findByName("Meera").orElseThrow().getFee();
    }
}
