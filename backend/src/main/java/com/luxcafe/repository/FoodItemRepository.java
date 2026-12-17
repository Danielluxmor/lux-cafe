package com.luxcafe.repository;

import com.luxcafe.entity.FoodItem;

import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Repository
public interface FoodItemRepository extends JpaRepository<FoodItem, Long> {

    // Find all food items with their categories
    @Override
    @EntityGraph(attributePaths = {"category"})
    List<FoodItem> findAll();

    // Find food item by ID with category
    @Override
    @EntityGraph(attributePaths = {"category"})
    Optional<FoodItem> findById(Long id);

    // Find food items by category ID
    @EntityGraph(attributePaths = {"category"})
    List<FoodItem> findByCategoryId(Long categoryId);

    // Find available food items
    @EntityGraph(attributePaths = {"category"})
    List<FoodItem> findByAvailableTrue();

    // Find unavailable food items
    @EntityGraph(attributePaths = {"category"})
    List<FoodItem> findByAvailableFalse();

    // Filter by VEG or NON_VEG
    @EntityGraph(attributePaths = {"category"})
    List<FoodItem> findByFoodTypeIgnoreCase(String foodType);

    // Search food items by name
    @EntityGraph(attributePaths = {"category"})
    List<FoodItem> findByNameContainingIgnoreCase(String name);

    // Find available food items by category
    @EntityGraph(attributePaths = {"category"})
    List<FoodItem> findByCategoryIdAndAvailableTrue(Long categoryId);

    // Check duplicate food item names within a category
    boolean existsByNameIgnoreCaseAndCategoryId(
            String name,
            Long categoryId
    );

    // Filter food items by price range and sorting
    @EntityGraph(attributePaths = {"category"})
    List<FoodItem> findByPriceBetween(
            BigDecimal minPrice,
            BigDecimal maxPrice,
            Sort sort
    );
}