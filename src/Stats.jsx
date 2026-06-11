import { useState, useEffect } from "react";
import { Users, Car, MapPin, Award } from "lucide-react";

export default function Stats() {
  const [counts, setCounts] = useState({
    travelers: 0,
    vehicles: 0,
    routes: 0,
    rating: 0,
  });

  useEffect(() => {
    const targets = {
      travelers: 15000,
      vehicles: 250,
      routes: 50,
      rating: 4.8,
    };

    const intervals = {};

    Object.keys(targets).forEach((key) => {
      let current = 0;
      const target = targets[key];
      const increment = target / 50;

      intervals[key] = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(intervals[key]);
        }
        setCounts((prev) => ({
          ...prev,
          [key]: current,
        }));
      }, 30);
    });

    return () => {
      Object.values(intervals).forEach((interval) => clearInterval(interval));
    };
  }, []);

  const stats = [
    {
      label: "Happy Travelers",
      value: `${Math.floor(counts.travelers)}+`,
      icon: Users,
      color: "blue",
      description: "Successful journeys completed",
    },
    {
      label: "Available Vehicles",
      value: `${Math.floor(counts.vehicles)}+`,
      icon: Car,
      color: "green",
      description: "Cars, bikes & scooters",
    },
    {
      label: "Scenic Routes",
      value: `${Math.floor(counts.routes)}+`,
      icon: MapPin,
      color: "orange",
      description: "Curated travel paths",
    },
    {
      label: "Rating",
      value: counts.rating.toFixed(1),
      icon: Award,
      color: "red",
      description: "Out of 5 stars",
    },
  ];

  return (
    <section id="why-us" className="stats-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Why Choose Travel Wise?</h2>
          <p className="section-subtitle">
            Trusted by thousands of adventurers across the Himalayas
          </p>
        </div>

        <div className="stats-grid">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const colorClass = `stat-${stat.color}`;

            return (
              <div key={index} className={`stat-card ${colorClass}`}>
                <div className="stat-card-inner">
                  <div className="stat-icon-wrapper">
                    <Icon size={32} className="stat-icon" />
                  </div>

                  <div className="stat-info">
                    <div className="stat-value">{stat.value}</div>
                    <div className="stat-label">{stat.label}</div>
                    <div className="stat-description">{stat.description}</div>
                  </div>

                  <div className="stat-decoration"></div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="features-highlight">
          <div className="feature-item">
            <span className="feature-icon">✨</span>
            <h4>Seamless Booking</h4>
            <p>Quick and easy vehicle booking in just 3 steps</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🛡️</span>
            <h4>Verified Vehicles</h4>
            <p>All vehicles are regularly maintained and insured</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🤝</span>
            <h4>Expert Support</h4>
            <p>24/7 customer support for all your needs</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">💰</span>
            <h4>Best Prices</h4>
            <p>Competitive rates with transparent pricing</p>
          </div>
        </div>
      </div>
    </section>
  );
}
