package com.example.shipmentapi;

import java.util.List;
import java.util.Set;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/shipments")
public class ShipmentController {
    private final ShipmentRepository repository;

    public ShipmentController(ShipmentRepository repository) {
        this.repository = repository;
    }

    record Input(String senderName, String receiverName, String destination, String status) {
        Shipment shipment(String id) {
            if (senderName == null || senderName.isBlank() ||
                receiverName == null || receiverName.isBlank() ||
                destination == null || destination.isBlank() ||
                status == null || !Set.of("PENDING", "IN_TRANSIT", "DELIVERED").contains(status)) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
            }
            return new Shipment(id, senderName.strip(), receiverName.strip(), destination.strip(), status);
        }
    }

    @GetMapping
    public List<Shipment> getAll() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public Shipment getById(@PathVariable String id) {
        return repository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Shipment create(@RequestBody Input input) {
        return repository.insert(input.shipment(null));
    }

    @PutMapping("/{id}")
    public Shipment update(@PathVariable String id, @RequestBody Input input) {
        return repository.save(input.shipment(getById(id).id()));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable String id) {
        repository.delete(getById(id));
    }
}
