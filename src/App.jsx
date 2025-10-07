import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Footer from "./components/Footer";
import PaymentButton from "./components/PaymentButton";

function App() {
  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <Hero />
      <section id="payment" style={{ padding: '4rem 0', backgroundColor: 'white' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
          <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '3rem' }}>Payment Section</h2>
          <div style={{ textAlign: 'center' }}>
            <PaymentButton />
          </div>
        </div>
      </section>
      <Features />
      <Footer />
    </div>
  );
}

export default App;
