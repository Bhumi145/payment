package com.example.razorpaydemo.service;

import com.example.razorpaydemo.model.PaymentOrder;
import com.example.razorpaydemo.repository.PaymentOrderRepository;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;

@Service
public class RazorpayService {

    private final RazorpayClient client;
    private final PaymentOrderRepository orderRepo;

    @Value("${razorpay.key.secret}")
    private String keySecret;

    public RazorpayService(RazorpayClient client, PaymentOrderRepository orderRepo) {
        this.client = client;
        this.orderRepo = orderRepo;
    }

    // Create order in Razorpay + save in DB
    public PaymentOrder createOrder(long amountInRupees) throws RazorpayException {
        long amountInPaise = amountInRupees * 100;

        JSONObject orderRequest = new JSONObject();
        orderRequest.put("amount", amountInPaise);
        orderRequest.put("currency", "INR");
        orderRequest.put("receipt", "txn_" + System.currentTimeMillis());
        orderRequest.put("payment_capture", 1);

        Order order = client.orders.create(orderRequest);

        PaymentOrder paymentOrder = new PaymentOrder();
        paymentOrder.setRazorpayOrderId(order.get("id"));

        // Safely convert amount to Long
        Object amountObj = order.get("amount");
        if (amountObj instanceof Number) {
            paymentOrder.setAmount(((Number) amountObj).longValue());
        } else {
            throw new IllegalArgumentException("Invalid amount type from Razorpay order");
        }

        paymentOrder.setCurrency(order.get("currency"));
        paymentOrder.setStatus("CREATED");

        return orderRepo.save(paymentOrder);
    }

    // Verify signature after payment
    public boolean verifyPayment(String orderId, String paymentId, String signature) {
        try {
            String payload = orderId + "|" + paymentId;
            String expected = hmacSha256(payload, keySecret);
            if (expected.equals(signature)) {
                PaymentOrder order = orderRepo.findByRazorpayOrderId(orderId);
                if (order != null) {
                    order.setStatus("PAID");
                    orderRepo.save(order);
                }
                return true;
            }
            return false;
        } catch (Exception e) {
            return false;
        }
    }

    private String hmacSha256(String data, String secret) throws Exception {
        Mac sha256Hmac = Mac.getInstance("HmacSHA256");
        SecretKeySpec secretKey = new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256");
        sha256Hmac.init(secretKey);
        byte[] hashBytes = sha256Hmac.doFinal(data.getBytes(StandardCharsets.UTF_8));

        StringBuilder sb = new StringBuilder();
        for (byte b : hashBytes) {
            sb.append(String.format("%02x", b));
        }
        return sb.toString();
    }
}
