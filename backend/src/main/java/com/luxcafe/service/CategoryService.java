package com.luxcafe.service;

import com.luxcafe.entity.Category;
import com.luxcafe.repository.CategoryRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    // Get all categories
    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }

    // Get active categories
    public List<Category> getActiveCategories() {
        return categoryRepository.findByActiveTrue();
    }

    // Get category by ID
    public Category getCategoryById(Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Category not found with ID: " + id
                ));
    }

    // Create category
    @Transactional
    public Category createCategory(Category category) {

        if (categoryRepository.existsByNameIgnoreCase(category.getName())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Category already exists: " + category.getName()
            );
        }

        category.setActive(true);

        return categoryRepository.save(category);
    }

    // Update category
    @Transactional
    public Category updateCategory(Long id, Category updatedCategory) {

        Category existingCategory = getCategoryById(id);

        categoryRepository.findByNameIgnoreCase(updatedCategory.getName())
                .filter(category -> !category.getId().equals(id))
                .ifPresent(category -> {
                    throw new ResponseStatusException(
                            HttpStatus.CONFLICT,
                            "Category name already exists: "
                                    + updatedCategory.getName()
                    );
                });

        existingCategory.setName(updatedCategory.getName());
        existingCategory.setDescription(updatedCategory.getDescription());

        if (updatedCategory.getActive() != null) {
            existingCategory.setActive(updatedCategory.getActive());
        }

        return categoryRepository.save(existingCategory);
    }

    // Delete category
    @Transactional
    public void deleteCategory(Long id) {

        Category category = getCategoryById(id);

        categoryRepository.delete(category);
    }
}