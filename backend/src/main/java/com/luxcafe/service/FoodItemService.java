package com.luxcafe.service;

import com.luxcafe.entity.Category;
import com.luxcafe.entity.FoodItem;
import com.luxcafe.repository.CategoryRepository;
import com.luxcafe.repository.FoodItemRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class FoodItemService {

    private final FoodItemRepository foodItemRepository;
    private final CategoryRepository categoryRepository;

    public FoodItemService(
            FoodItemRepository foodItemRepository,
            CategoryRepository categoryRepository) {

        this.foodItemRepository = foodItemRepository;
        this.categoryRepository = categoryRepository;
    }

    // Get all food items
    public List<FoodItem> getAllFoodItems() {
        return foodItemRepository.findAll();
    }

    // Get food item by ID
    public FoodItem getFoodItemById(Long id) {
        return foodItemRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Food item not found with ID: " + id));
    }

    // Get available food items
    public List<FoodItem> getAvailableFoodItems() {
        return foodItemRepository.findByAvailableTrue();
    }

    // Get unavailable food items
    public List<FoodItem> getUnavailableFoodItems() {
        return foodItemRepository.findByAvailableFalse();
    }

    // Update food item availability
    @Transactional
    public FoodItem updateFoodItemAvailability(
            Long id, Boolean available) {

        if (available == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Availability status is required");
        }

        FoodItem foodItem = getFoodItemById(id);

        foodItem.setAvailable(available);

        return foodItemRepository.save(foodItem);
    }

    // Get food items by category
    public List<FoodItem> getFoodItemsByCategory(Long categoryId) {

        validateCategory(categoryId);

        return foodItemRepository.findByCategoryId(categoryId);
    }

    // Filter food items by VEG or NON_VEG
    public List<FoodItem> getFoodItemsByType(String foodType) {

        if (foodType == null ||
                (!foodType.equalsIgnoreCase("VEG")
                && !foodType.equalsIgnoreCase("NON_VEG"))) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Food type must be VEG or NON_VEG");
        }

        return foodItemRepository.findByFoodTypeIgnoreCase(foodType);
    }

    // Search food items by name
    public List<FoodItem> searchFoodItems(String keyword) {

        if (keyword == null || keyword.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Search keyword is required");
        }

        return foodItemRepository
                .findByNameContainingIgnoreCase(keyword.trim());
    }

    // Create food item
    @Transactional
    public FoodItem createFoodItem(FoodItem foodItem) {

        if (foodItem == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Food item data is required");
        }

        validateFoodItem(foodItem);

        Long categoryId = foodItem.getCategory().getId();

        validateCategory(categoryId);

        boolean duplicate = foodItemRepository
                .findByCategoryId(categoryId)
                .stream()
                .anyMatch(item -> item.getName()
                        .equalsIgnoreCase(foodItem.getName().trim()));

        if (duplicate) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Food item already exists in this category");
        }

        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Category not found with ID: " + categoryId));

        foodItem.setName(foodItem.getName().trim());
        foodItem.setCategory(category);

        if (foodItem.getAvailable() == null) {
            foodItem.setAvailable(true);
        }

        return foodItemRepository.save(foodItem);
    }

    // Update food item
    @Transactional
    public FoodItem updateFoodItem(
            Long id, FoodItem updatedFoodItem) {

        if (updatedFoodItem == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Food item data is required");
        }

        FoodItem existingFoodItem = getFoodItemById(id);

        validateFoodItem(updatedFoodItem);

        Long categoryId = updatedFoodItem.getCategory().getId();

        validateCategory(categoryId);

        boolean duplicate = foodItemRepository
                .findByCategoryId(categoryId)
                .stream()
                .anyMatch(item ->
                        !item.getId().equals(id)
                        && item.getName().equalsIgnoreCase(
                                updatedFoodItem.getName().trim()));

        if (duplicate) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Food item already exists in this category");
        }

        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Category not found with ID: " + categoryId));

        existingFoodItem.setName(updatedFoodItem.getName().trim());
        existingFoodItem.setDescription(updatedFoodItem.getDescription());
        existingFoodItem.setPrice(updatedFoodItem.getPrice());
        existingFoodItem.setFoodType(updatedFoodItem.getFoodType());
        existingFoodItem.setImageUrl(updatedFoodItem.getImageUrl());
        existingFoodItem.setAvailable(updatedFoodItem.getAvailable());
        existingFoodItem.setCategory(category);

        return foodItemRepository.save(existingFoodItem);
    }

    // Delete food item
    @Transactional
    public void deleteFoodItem(Long id) {

        FoodItem foodItem = getFoodItemById(id);

        foodItemRepository.delete(foodItem);
    }

    // Validate food item
    private void validateFoodItem(FoodItem foodItem) {

        if (foodItem.getName() == null ||
                foodItem.getName().isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Food item name is required");
        }

        if (foodItem.getPrice() == null ||
                foodItem.getPrice().signum() <= 0) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Food item price must be greater than zero");
        }

        if (foodItem.getFoodType() == null ||
                (!foodItem.getFoodType().equalsIgnoreCase("VEG")
                && !foodItem.getFoodType().equalsIgnoreCase("NON_VEG"))) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Food type must be VEG or NON_VEG");
        }

        if (foodItem.getCategory() == null ||
                foodItem.getCategory().getId() == null) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Category ID is required");
        }
    }

    // Validate category
    private void validateCategory(Long categoryId) {

        if (categoryId == null ||
                !categoryRepository.existsById(categoryId)) {

            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Category not found with ID: " + categoryId);
        }
    }
}