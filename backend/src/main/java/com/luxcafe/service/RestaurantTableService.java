package com.luxcafe.service;

import com.luxcafe.entity.RestaurantTable;
import com.luxcafe.enums.TableStatus;
import com.luxcafe.exception.ResourceNotFoundException;
import com.luxcafe.repository.RestaurantTableRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class RestaurantTableService {

    private final RestaurantTableRepository tableRepository;

    public RestaurantTableService(
            RestaurantTableRepository tableRepository) {
        this.tableRepository = tableRepository;
    }

    // CREATE TABLE
    @Transactional
    public RestaurantTable createTable(RestaurantTable table) {

        if (table.getTableNumber() == null ||
                table.getTableNumber().trim().isEmpty()) {
            throw new IllegalArgumentException(
                    "Table number is required");
        }

        table.setTableNumber(table.getTableNumber().trim());

        if (tableRepository.existsByTableNumber(
                table.getTableNumber())) {
            throw new IllegalArgumentException(
                    "Table number already exists");
        }

        if (table.getCapacity() == null ||
                table.getCapacity() <= 0) {
            throw new IllegalArgumentException(
                    "Table capacity must be greater than zero");
        }

        table.setStatus(TableStatus.AVAILABLE);

        return tableRepository.save(table);
    }

    // GET ALL TABLES
    public List<RestaurantTable> getAllTables() {
        return tableRepository.findAll();
    }

    // GET TABLE BY ID
    public RestaurantTable getTableById(Long id) {
        return tableRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Table not found with ID: " + id));
    }

    // GET TABLES BY STATUS
    public List<RestaurantTable> getTablesByStatus(
            TableStatus status) {

        if (status == null) {
            throw new IllegalArgumentException(
                    "Table status is required");
        }

        return tableRepository.findByStatus(status);
    }

    // UPDATE TABLE
    @Transactional
    public RestaurantTable updateTable(
            Long id, RestaurantTable updatedTable) {

        RestaurantTable existingTable = getTableById(id);

        if (updatedTable.getTableNumber() == null ||
                updatedTable.getTableNumber().trim().isEmpty()) {
            throw new IllegalArgumentException(
                    "Table number is required");
        }

        String newTableNumber =
                updatedTable.getTableNumber().trim();

        if (!existingTable.getTableNumber()
                .equalsIgnoreCase(newTableNumber)) {

            if (tableRepository.existsByTableNumber(newTableNumber)) {
                throw new IllegalArgumentException(
                        "Table number already exists");
            }
        }

        if (updatedTable.getCapacity() == null ||
                updatedTable.getCapacity() <= 0) {
            throw new IllegalArgumentException(
                    "Table capacity must be greater than zero");
        }

        existingTable.setTableNumber(newTableNumber);
        existingTable.setCapacity(updatedTable.getCapacity());

        return tableRepository.save(existingTable);
    }

    // UPDATE TABLE STATUS
    @Transactional
    public RestaurantTable updateTableStatus(
            Long id, TableStatus status) {

        if (status == null) {
            throw new IllegalArgumentException(
                    "Table status is required");
        }

        RestaurantTable table = getTableById(id);

        table.setStatus(status);

        return tableRepository.save(table);
    }

    // DELETE TABLE
    @Transactional
    public void deleteTable(Long id) {

        RestaurantTable table = getTableById(id);

        if (table.getStatus() == TableStatus.OCCUPIED) {
            throw new IllegalArgumentException(
                    "Occupied table cannot be deleted");
        }

        tableRepository.delete(table);
    }
}