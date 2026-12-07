package dev.learn.foodorder.order;

import java.util.List;

public record OrderResponse(Long id, String dish, int priceRupees, Long version, List<String> items) {

    public static OrderResponse from(KitchenOrder order) {
        List<String> names = order.getItems().stream().map(OrderItem::getName).toList();
        return new OrderResponse(order.getId(), order.getDish(), order.getPriceRupees(), order.getVersion(), names);
    }
}
