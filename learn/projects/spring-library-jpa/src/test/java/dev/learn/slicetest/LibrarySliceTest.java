package dev.learn.slicetest;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.SpringBootConfiguration;
import org.springframework.context.annotation.Import;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

record SliceForm(String name, int fee) {}

record SliceView(Long id, String name, int fee) {}

interface SliceCards {
    SliceView create(SliceForm form);
}

@RestController
class SliceDesk {
    private final SliceCards cards;

    SliceDesk(SliceCards cards) {
        this.cards = cards;
    }

    @PostMapping("/cards")
    ResponseEntity<SliceView> create(@RequestBody SliceForm form) {
        return ResponseEntity.status(201).body(cards.create(form));
    }
}

@SpringBootConfiguration
class SliceBoot {
}

@WebMvcTest(controllers = SliceDesk.class)
@AutoConfigureMockMvc(addFilters = false)
@Import(SliceDesk.class)
public class LibrarySliceTest {

    @Autowired
    MockMvc mvc;

    @MockitoBean
    SliceCards cards;

    @Test
    void createIs201WithoutADatabase() throws Exception {
        // The slice checks the route. It does not open H2 and it does not check a token.
        when(cards.create(any())).thenReturn(new SliceView(1L, "Meera", 40));
        mvc.perform(post("/cards").contentType(MediaType.APPLICATION_JSON).content("{\"name\":\"Meera\",\"fee\":40}"))
                .andExpect(status().isCreated())
                .andExpect(content().json("{\"id\":1,\"name\":\"Meera\",\"fee\":40}"));
    }
}
