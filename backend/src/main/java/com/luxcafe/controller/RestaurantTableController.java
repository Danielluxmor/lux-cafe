package com.luxcafe.controller;

import com.luxcafe.entity.RestaurantTable;
import com.luxcafe.enums.TableStatus;
import com.luxcafe.service.RestaurantTableService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/tables")
public class RestaurantTableController {

    private final RestaurantTableService tableService;

    public RestaurantTableController(
            RestaurantTableService tableService) {
        this.tableService = tableService;
    }

    // CREATE TABLE
    @PostMapping
    public ResponseEntity<RestaurantTable> createTable(
            @Valid @RequestBody RestaurantTable table) {

        RestaurantTable savedTable =
                tableService.createTable(table);

        return new ResponseEntity<>(
                savedTable, HttpStatus.CREATED);
    }

    // GET ALL TABLES
    @GetMapping
    public ResponseEntity<List<RestaurantTable>> getAllTables() {

        return ResponseEntity.ok(
                tableService.getAllTables());
    }

    // GET TABLE BY ID
    @GetMapping("/{id}")
    public ResponseEntity<RestaurantTable> getTableById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                tableService.getTableById(id));
    }

    // GET TABLES BY STATUS
    @GetMapping("/status/{status}")
    public ResponseEntity<List<RestaurantTable>> getTablesByStatus(
            @PathVariable TableStatus status) {

        return ResponseEntity.ok(
                tableService.getTablesByStatus(status));
    }

    // UPDATE TABLE
    @PutMapping("/{id}")
    public ResponseEntity<RestaurantTable> updateTable(
            @PathVariable Long id,
            @Valid @RequestBody RestaurantTable table) {

        return ResponseEntity.ok(
                tableService.updateTable(id, table));
    }

    // UPDATE TABLE STATUS
    @PatchMapping("/{id}/status")
    public ResponseEntity<RestaurantTable> updateTableStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {

        String statusValue = request.get("status");

        if (statusValue == null || statusValue.isBlank()) {
            throw new IllegalArgumentException(
                    "Table status is required");
        }

        TableStatus status;

        try {
            status = TableStatus.valueOf(
                    statusValue.trim().toUpperCase());
        } catch (IllegalArgumentException exception) {
            throw new IllegalArgumentException(
                    "Invalid table status. Allowed: AVAILABLE, OCCUPIED, RESERVED, MAINTENANCE");
        }

        return ResponseEntity.ok(
                tableService.updateTableStatus(id, status));
    }

    // DELETE TABLE
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteTable(
            @PathVariable Long id) {

        tableService.deleteTable(id);

        return ResponseEntity.ok(
                "Restaurant table deleted successfully");
    }
}