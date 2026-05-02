package com.oms.controller;

import com.oms.model.Order;
import com.oms.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/orders")
@CrossOrigin(origins = "*") // Vital to allow the frontend to call these APIs!
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    // Add a New Order (POST request)
    @PostMapping
    public ResponseEntity<?> addOrder(@RequestBody Order order) {
        // Validate that Order ID is not null or empty
        if (order.getOrderId() == null || order.getOrderId().trim().isEmpty()) {
            return new ResponseEntity<>("Order ID is mandatory", HttpStatus.BAD_REQUEST);
        }

        // Check if an order with this ID already exists
        Optional<Order> existingOrder = orderRepository.findById(order.getOrderId());
        if (existingOrder.isPresent()) {
            return new ResponseEntity<>("An Order with ID '" + order.getOrderId() + "' already exists.", HttpStatus.CONFLICT);
        }

        // Save order to database
        Order savedOrder = orderRepository.save(order);
        return new ResponseEntity<>(savedOrder, HttpStatus.CREATED);
    }

    // View Orders (GET request)
    @GetMapping
    public ResponseEntity<List<Order>> getAllOrders() {
        // Fetch all data from database
        List<Order> orders = orderRepository.findAll();
        return new ResponseEntity<>(orders, HttpStatus.OK);
    }
}
