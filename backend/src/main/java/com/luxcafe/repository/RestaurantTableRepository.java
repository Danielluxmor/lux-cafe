package com.luxcafe.repository;

import com.luxcafe.entity.RestaurantTable;
import com.luxcafe.enums.TableStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RestaurantTableRepository
        extends JpaRepository<RestaurantTable, Long> {

    boolean existsByTableNumber(String tableNumber);

    List<RestaurantTable> findByStatus(TableStatus status);

}