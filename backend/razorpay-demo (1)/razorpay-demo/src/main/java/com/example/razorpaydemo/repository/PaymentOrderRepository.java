package com.example.razorpaydemo.repository;

import com.example.razorpaydemo.model.PaymentOrder;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PaymentOrderRepository extends JpaRepository<PaymentOrder, Long> {
    PaymentOrder findByRazorpayOrderId(String razorpayOrderId);
}
