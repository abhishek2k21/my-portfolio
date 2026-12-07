package dev.learn.foodorder.order;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class OrderService {

    private final OrderRepository orders;

    public OrderService(OrderRepository orders) {
        this.orders = orders;
    }

    @Transactional
    public OrderResponse place(OrderRequest request) {
        KitchenOrder order = new KitchenOrder();
        order.setDish(request.dish());
        order.setPriceRupees(request.priceRupees());
        for (String item : request.items()) {
            order.addItem(item);
        }
        return OrderResponse.from(orders.save(order));
    }

    @Transactional(readOnly = true)
    public Page<OrderResponse> list(Pageable pageable) {
        return orders.findAll(pageable).map(OrderResponse::from);
    }

    @Transactional
    public OrderResponse changePrice(Long id, int priceRupees) {
        KitchenOrder order = orders.findById(id).orElseThrow();
        order.setPriceRupees(priceRupees);
        return OrderResponse.from(order);
    }

}
