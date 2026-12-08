package dev.learn.foodorder.order;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<KitchenOrder, Long> {

    @EntityGraph(attributePaths = "items")
    @Override
    Page<KitchenOrder> findAll(Pageable pageable);
}
