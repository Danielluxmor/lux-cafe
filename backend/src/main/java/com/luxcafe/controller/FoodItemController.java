package com.luxcafe.controller;

import com.luxcafe.entity.FoodItem;
import com.luxcafe.service.FoodItemService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/food-items")
@CrossOrigin(origins = "http://localhost:5173")
public class FoodItemController {

    private final FoodItemService foodItemService;

    public FoodItemController(FoodItemService foodItemService) {
        this.foodItemService = foodItemService;
    }

    // Get all food items
    @GetMapping
    public ResponseEntity<List<FoodItem>> getAllFoodItems() {
        return ResponseEntity.ok(foodItemService.getAllFoodItems());
    }

    // Get available food items
    @GetMapping("/available")
    public ResponseEntity<List<FoodItem>> getAvailableFoodItems() {
        return ResponseEntity.ok(foodItemService.getAvailableFoodItems());
    }

    // Get unavailable food items
    @GetMapping("/unavailable")
    public ResponseEntity<List<FoodItem>> getUnavailableFoodItems() {
        return ResponseEntity.ok(foodItemService.getUnavailableFoodItems());
    }

    // Update food item availability
    @PatchMapping("/{id}/availability")
    public ResponseEntity<FoodItem> updateFoodItemAvailability(
            @PathVariable Long id,
            @RequestBody Map<String, Boolean> request) {

        Boolean available = request.get("available");

        if (available == null) {
            return ResponseEntity.badRequest().build();
        }

        return ResponseEntity.ok(
                foodItemService.updateFoodItemAvailability(id, available));
    }

    // Get food items by category
    @GetMapping("/category/{categoryId}")
    public ResponseEntity<List<FoodItem>> getFoodItemsByCategory(
            @PathVariable Long categoryId) {
        return ResponseEntity.ok(
                foodItemService.getFoodItemsByCategory(categoryId));
    }

    // Filter VEG / NON_VEG
    @GetMapping("/type/{foodType}")
    public ResponseEntity<List<FoodItem>> getFoodItemsByType(
            @PathVariable String foodType) {
        return ResponseEntity.ok(
                foodItemService.getFoodItemsByType(foodType));
    }

    // Search food items
    @GetMapping("/search")
    public ResponseEntity<List<FoodItem>> searchFoodItems(
            @RequestParam String keyword) {
        return ResponseEntity.ok(
                foodItemService.searchFoodItems(keyword));
    }

    // Get food item by ID
    @GetMapping("/{id:\\d+}")
    public ResponseEntity<FoodItem> getFoodItemById(
            @PathVariable Long id) {
        return ResponseEntity.ok(
                foodItemService.getFoodItemById(id));
    }

    // Create food item
    @PostMapping
    public ResponseEntity<FoodItem> createFoodItem(
            @Valid @RequestBody FoodItem foodItem) {

        FoodItem createdFoodItem =
                foodItemService.createFoodItem(foodItem);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(createdFoodItem);
    }

    // Update food item
    @PutMapping("/{id}")
    public ResponseEntity<FoodItem> updateFoodItem(
            @PathVariable Long id,
            @Valid @RequestBody FoodItem foodItem) {
        return ResponseEntity.ok(
                foodItemService.updateFoodItem(id, foodItem));
    }

    // Delete food item
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFoodItem(
            @PathVariable Long id) {

        foodItemService.deleteFoodItem(id);

        return ResponseEntity.noContent().build();
    }
}