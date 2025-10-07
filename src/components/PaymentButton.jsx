import React, { useState } from "react";
import useRazorpay from "../hooks/useRazorpay";

const PaymentButton = () => {
  const [amount, setAmount] = useState(0);
  const razorpayLoaded = useRazorpay();

  const handlePayment = async () => {
    if (!razorpayLoaded) {
      alert("Razorpay SDK not loaded. Please wait.");
      return;
    }

    if (amount <= 0) {
      alert("Please enter a valid amount greater than 0.");
      return;
    }

    try {
      // Create order via backend
      const response = await fetch('/api/payments/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ amount: amount * 100 }), // Amount in paise
      });

      if (!response.ok) {
        throw new Error('Failed to create order');
      }

      const orderData = await response.json();

      const options = {
        key: orderData.key, // Use key from backend
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Razorpay Demo",
        description: "Test Payment",
        order_id: orderData.orderId, // Use order ID from backend
        handler: async function (response) {
          // Verify payment via backend
          const verifyResponse = await fetch('/api/payments/verify', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              orderId: response.razorpay_order_id,
              paymentId: response.razorpay_payment_id,
              signature: response.razorpay_signature,
            }),
          });

          if (verifyResponse.ok) {
            alert("Payment Successful! Payment ID: " + response.razorpay_payment_id);
          } else {
            alert("Payment verification failed.");
          }
        },
        prefill: {
          name: "Demo User",
          email: "demo@example.com",
        },
        theme: { color: "#3399cc" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <label style={{ display: 'block', marginBottom: '1rem' }}>
        Amount (₹):
        <input
          type="number"
          value={amount || ""}
          onChange={(e) => setAmount(Number(e.target.value))}
          min="1"
          step="0.01"
          placeholder="Enter amount"
          style={{ marginLeft: '0.5rem', padding: '0.5rem' }}
        />
      </label>
      <button onClick={handlePayment} disabled={!razorpayLoaded} style={{ padding: '0.75rem 1.5rem', backgroundColor: '#3399cc', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer' }}>
        {razorpayLoaded ? `Pay ₹${amount}` : "Loading Payment..."}
      </button>
    </div>
  );
};

export default PaymentButton;
