package com.example.shipmentapi;

import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class ShipmentApiApplication {
    public static void main(String[] args) {
        SpringApplication.run(ShipmentApiApplication.class, args);
    }

    @Bean
    CommandLineRunner seedData(ShipmentRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                repository.insert(List.of(
                    new Shipment(null, "Sandip Perera", "Navod Gunasinghe", "Colombo", "PENDING"),
                    new Shipment(null, "Amara Senarath", "Dilini Fernando", "Singapore", "IN_TRANSIT"),
                    new Shipment(null, "Ruwan Jayasuriya", "Kasun Silva", "Dubai", "DELIVERED")
                ));
            }
        };
    }
}
