package dev.learn.foodorder.menu;

import java.util.concurrent.atomic.AtomicInteger;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

@Service
public class MenuService {

    private final AtomicInteger loads = new AtomicInteger();

    @Cacheable("menu")
    public int priceOf(String dish) {
        loads.incrementAndGet();
        return "dosa".equals(dish) ? 120 : 80;
    }

    public int loads() {
        return loads.get();
    }
}
