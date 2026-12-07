package dev.learn.foodorder;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import dev.learn.foodorder.menu.MenuService;
import dev.learn.foodorder.notify.TicketNotifier;
import dev.learn.foodorder.order.KitchenOrder;
import dev.learn.foodorder.order.OrderRepository;
import dev.learn.foodorder.security.JwtService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.dao.OptimisticLockingFailureException;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.support.TransactionTemplate;

@SpringBootTest
@AutoConfigureMockMvc
class OrderApiTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private JwtService tokens;

    @Autowired
    private MenuService menu;

    @Autowired
    private TicketNotifier tickets;

    @Autowired
    private OrderRepository orders;

    @Autowired
    private PlatformTransactionManager txManager;

    private TransactionTemplate tx() {
        return new TransactionTemplate(txManager);
    }

    @Test
    void placesAPagedOrderAndRejectsABlankDish() throws Exception {
        mockMvc.perform(post("/api/orders")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"dish\":\"dosa\",\"priceRupees\":120,\"items\":[\"dosa\"]}"))
                .andExpect(status().isUnauthorized());

        String token = tokens.issue("cook");
        mockMvc.perform(post("/api/orders")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"dish\":\"dosa\",\"priceRupees\":120,\"items\":[\"dosa\",\"sambar\"]}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.dish").value("dosa"))
                .andExpect(jsonPath("$.priceRupees").value(120))
                .andExpect(jsonPath("$.items[1]").value("sambar"));

        mockMvc.perform(get("/api/orders?page=0&size=10").header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content[*].dish", hasItem("dosa")))
                .andExpect(jsonPath("$.content[?(@.dish=='dosa')].items[0]", hasItem("dosa")));

        mockMvc.perform(post("/api/orders")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"dish\":\"\",\"priceRupees\":120,\"items\":[\"dosa\"]}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("invalid dish"));

        mockMvc.perform(get("/actuator/health")).andExpect(status().isOk());
    }

    @Test
    void cacheLoadsOnceAndAsyncLeavesTheCallerThread() throws Exception {
        assertThat(menu.priceOf("dosa")).isEqualTo(120);
        assertThat(menu.priceOf("dosa")).isEqualTo(120);
        assertThat(menu.loads()).isEqualTo(1);

        String caller = Thread.currentThread().getName();
        tickets.printed(1L);
        assertThat(tickets.await()).isTrue();
        assertThat(tickets.threadName()).isNotEqualTo(caller);
    }

    @Test
    void secondSaveWithAStaleVersionFails() {
        Long id = tx().execute(status -> {
            KitchenOrder order = new KitchenOrder();
            order.setDish("idli");
            order.setPriceRupees(40);
            order.addItem("idli");
            return orders.save(order).getId();
        });
        KitchenOrder stale = tx().execute(status -> orders.findById(id).orElseThrow());
        tx().executeWithoutResult(status -> orders.findById(id).orElseThrow().setPriceRupees(50));
        org.junit.jupiter.api.Assertions.assertThrows(OptimisticLockingFailureException.class, () ->
                tx().executeWithoutResult(status -> {
                    stale.setPriceRupees(60);
                    orders.save(stale);
                }));
    }
}
