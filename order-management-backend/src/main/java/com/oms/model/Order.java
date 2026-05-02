package com.oms.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "orders") // 'order' is a reserved SQL keyword, so we use 'orders'
public class Order {

    @Id
    private String orderId; // User-entered, not auto-generated
    
    private String name;
    private String date;
    private String status;
    private Double amount;

    public Order() {
    }

    public Order(String orderId, String name, String date, String status, Double amount) {
        this.orderId = orderId;
        this.name = name;
        this.date = date;
        this.status = status;
        this.amount = amount;
    }

    // Getters and Setters
    public String getOrderId() {
        return orderId;
    }

    public void setOrderId(String orderId) {
        this.orderId = orderId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Double getAmount() {
        return amount;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }
}
