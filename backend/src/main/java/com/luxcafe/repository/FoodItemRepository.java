package com.luxcafe.repository;

import com.luxcafe.entity.FoodItem;

import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface FoodItemRepository extends JpaRepository<FoodItem, Long> {

    // Find food items by category ID
    List<FoodItem> findByCategoryId(Long categoryId);

    // Find available food items
    List<FoodItem> findByAvailableTrue();

    // Find unavailable food items
    List<FoodItem> findByAvailableFalse();

    // Filter by VEG or NON_VEG
    List<FoodItem> findByFoodTypeIgnoreCase(String foodType);

    // Search food items by name
    List<FoodItem> findByNameContainingIgnoreCase(String name);

    // Find available food items by category
    List<FoodItem> findByCategoryIdAndAvailableTrue(Long categoryId);

    // Check duplicate food item names within a category
    boolean existsByNameIgnoreCaseAndCategoryId(String name, Long categoryId);

    // Filter food items by price range and sorting
    List<FoodItem> findByPriceBetween(
            BigDecimal minPrice,
            BigDecimal maxPrice,
            Sort sort
    );
}