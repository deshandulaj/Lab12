package com.example.shipmentapi;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document("shipments")
public record Shipment(@Id String id, String senderName, String receiverName,
                       String destination, String status) { }
