import React from 'react';

const Features = () => {
  const features = [
    {
      title: 'Secure Payments',
      description: 'Bank-grade security for all transactions',
      icon: '🔒'
    },
    {
      title: 'Fast Integration',
      description: 'Easy to integrate with your app',
      icon: '⚡'
    },
    {
      title: 'Global Reach',
      description: 'Accept payments from anywhere',
      icon: '🌍'
    },
    {
      title: '24/7 Support',
      description: 'Round-the-clock customer support',
      icon: '🛠️'
    }
  ];

  return (
    <section id="about" className="features">
      <div className="features-container">
        <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '3rem' }}>Features</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{feature.icon}</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>{feature.title}</h3>
              <p style={{ color: '#6b7280' }}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
