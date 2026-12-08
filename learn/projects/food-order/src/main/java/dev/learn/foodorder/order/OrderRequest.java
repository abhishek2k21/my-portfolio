package dev.learn.foodorder.order;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import java.util.List;

public record OrderRequest(
        @NotBlank @Size(max = 80) String dish,
        @Positive int priceRupees,
        @NotEmpty List<@NotBlank @Size(max = 80) String> items) {
}
