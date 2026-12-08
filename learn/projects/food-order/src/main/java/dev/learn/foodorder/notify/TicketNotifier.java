package dev.learn.foodorder.notify;

import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicReference;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
public class TicketNotifier {

    private final AtomicReference<String> threadName = new AtomicReference<>();
    private final CountDownLatch done = new CountDownLatch(1);

    @Async
    public void printed(Long orderId) {
        threadName.set(Thread.currentThread().getName());
        done.countDown();
    }

    public boolean await() throws InterruptedException {
        return done.await(3, TimeUnit.SECONDS);
    }

    public String threadName() {
        return threadName.get();
    }
}
