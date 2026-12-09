package dev.learn.library;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface CardRepo extends JpaRepository<CardRow, Long> {

    Optional<CardRow> findByName(String name);
}
