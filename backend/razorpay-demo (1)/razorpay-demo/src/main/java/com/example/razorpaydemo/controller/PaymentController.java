package com.example.razorpaydemo.controller;

import com.example.razorpaydemo.model.PaymentOrder;
import com.example.razorpaydemo.service.RazorpayService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/payments")
@CrossOrigin(origins = "http://localhost:5173")
public class PaymentController {

    private final RazorpayService razorpayService;

    @Value("${razorpay.key.id}")
    private String razorpayKeyId;

    public PaymentController(RazorpayService razorpayService) {
        this.razorpayService = razorpayService;
    }

    // Create order
    @PostMapping("/create-order")
    public ResponseEntity<?> createOrder(@RequestBody Map<String, Object> req) {
        try {
            long amount = ((Number) req.get("amount")).longValue();
            PaymentOrder order = razorpayService.createOrder(amount);

            return ResponseEntity.ok(Map.of(
                    "orderId", order.getRazorpayOrderId(),
                    "amount", order.getAmount(),
                    "currency", order.getCurrency(),
                    "key", razorpayKeyId
            ));
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of("error", e.getMessage()));
        }
    }

    // Verify payment
    @PostMapping("/verify")
    public ResponseEntity<?> verify(@RequestBody Map<String, String> req) {
        String orderId = req.get("orderId");
        String paymentId = req.get("paymentId");
        String signature = req.get("signature");

        boolean valid = razorpayService.verifyPayment(orderId, paymentId, signature);
        return valid
                ? ResponseEntity.ok(Map.of("status", "success"))
                : ResponseEntity.badRequest().body(Map.of("status", "failure"));
    }
}
