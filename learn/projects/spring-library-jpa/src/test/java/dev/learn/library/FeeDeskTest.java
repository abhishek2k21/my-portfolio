package dev.learn.library;

import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(FeeDesk.class)
public class FeeDeskTest {

    @Autowired
    MockMvc mvc;

    @MockitoBean
    CardRepo cards;

    @Test
    void feeIsForty() throws Exception {
        // The slice checks status and body without booting the database
        when(cards.findByName("Meera")).thenReturn(Optional.of(new CardRow("Meera", 40)));
        mvc.perform(get("/fee")).andExpect(status().isOk()).andExpect(content().string("40"));
    }
}
