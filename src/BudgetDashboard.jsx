import React, { useState } from "react";
import {
  Search,
  Calendar,
  Plane,
  Train,
  Bus,
  Star,
  BedDouble,
  Home,
  Ticket,
  Building,
  Camera,
} from "lucide-react";
import "./App.css";

// 1. Define our data arrays outside the component to keep things clean
const transportOptions = [
  {
    id: "t1",
    title: "FlyBudget Airways",
    subtitle: "2 hrs · Direct",
    price: 3000,
    icon: Plane,
  },
  {
    id: "t2",
    title: "Himalayan Express",
    subtitle: "8 hrs · Scenic",
    price: 1200,
    icon: Train,
  },
  {
    id: "t3",
    title: "Volvo Night Bus",
    subtitle: "12 hrs · Overnight",
    price: 800,
    icon: Bus,
  },
];

const accommodationOptions = [
  {
    id: "a1",
    title: "Mountain View Resort",
    subtitle: "Old Manali",
    price: 5600,
    rate: "Rs800/nt"  ,
    stars: 3,
    icon: Building,
    colorClass: "gradient-orange",
  },
  {
    id: "a2",
    title: "The Backpacker Hostel",
    subtitle: "Vashisht",
    price: 2450,
    rate: "Rs350/nt",
    stars: 2,
    icon: BedDouble,
    colorClass: "gradient-teal",
  },
  {
    id: "a3",
    title: "Pine Tree Cottage",
    subtitle: "Naggar Road",
    price: 7700,
    rate: "Rs1100/nt",
    stars: 4,
    icon: Home,
    colorClass: "gradient-peach",
  },
];

const activityOptions = [
  {
    id: "act1",
    title: "Rohtang Pass Tour",
    subtitle: "Guided tour & access",
    price: 1500,
    icon: Ticket,
    colorClass: "gradient-blue",
  },
  {
    id: "act2",
    title: "Solang Valley Adventure",
    subtitle: "Paragliding & ATVs",
    price: 2500,
    icon: Ticket,
    colorClass: "gradient-brown",
  },
  {
    id: "act3",
    title: "Mall Road Walk",
    subtitle: "Self-guided photo tour",
    price: 0,
    icon: Camera,
    colorClass: "gradient-green",
  },
];

const BudgetDashboard = () => {
  const [budget, setBudget] = useState(15000);
  const [arrivalDate, setArrivalDate] = useState("2026-06-01");
  const [departureDate, setDepartureDate] = useState("2026-07-01");

  // 2. Track the active selection for each category
  const [selectedTransport, setSelectedTransport] = useState(
    transportOptions[0],
  );
  const [selectedAccommodation, setSelectedAccommodation] = useState(
    accommodationOptions[0],
  );
  const [selectedActivity, setSelectedActivity] = useState(activityOptions[0]);

  // 3. Dynamic Calculation Logic
  // Using 'let' as this array is specifically intended to be reassigned/mutated
  // if you later add features to filter out canceled or nullified bookings.
  let activeItineraryCosts = [
    selectedTransport.price,
    selectedAccommodation.price,
    selectedActivity.price,
  ];

  const totalCost = activeItineraryCosts.reduce((sum, cost) => sum + cost, 0);
  const remainingBudget = budget - totalCost;

  // 4. Calculate responsive percentages for the progress bar
  const safeBudget = budget > 0 ? budget : 1;
  const getPercentage = (amount) => Math.max(0, (amount / safeBudget) * 100);

  const progressStyles = {
    transport: { width: `${getPercentage(selectedTransport.price)}%` },
    accommodation: { width: `${getPercentage(selectedAccommodation.price)}%` },
    activities: { width: `${getPercentage(selectedActivity.price)}%` },
    remaining: {
      width: remainingBudget > 0 ? `${getPercentage(remainingBudget)}%` : "0%",
      background:
        remainingBudget < 0 ? "linear-gradient(135deg, #ef4444, #dc2626)" : "",
    },
  };

  const handleSliderChange = (e) => setBudget(Number(e.target.value));

  // Reusable helper for the active card styling
  const getActiveStyle = (isSelected) => ({
    cursor: "pointer",
    borderColor: isSelected ? "#4f46e5" : "rgba(255, 255, 255, 0.8)",
    background: isSelected
      ? "rgba(255, 255, 255, 0.9)"
      : "rgba(255, 255, 255, 0.5)",
    boxShadow: isSelected ? "0 12px 24px rgba(79, 70, 229, 0.15)" : "none",
    transform: isSelected ? "scale(1.02)" : "scale(1)",
  });

  return (
    <div className="dashboard-wrapper">
      <div className="container">
        <h1 className="main-title">BudgetSmart Travel.</h1>

        {/* Top Search & Filter Bar */}
        <div className="search-bar-card">
          <div className="input-group">
            <label>Destination</label>
            <div className="input-wrapper">
              <Search className="input-icon" size={18} />
              <input type="text" defaultValue="Himachal Pradesh, Manali" />
            </div>
          </div>

          <div className="input-group input-group-date">
            <label>Arrival</label>
            <div className="input-wrapper">
              <Calendar className="input-icon" size={18} />
              <input
                type="date"
                value={arrivalDate}
                onChange={(e) => setArrivalDate(e.target.value)}
              />
            </div>
          </div>

          <div className="input-group input-group-date">
            <label>Departure</label>
            <div className="input-wrapper">
              <Calendar className="input-icon" size={18} />
              <input
                type="date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
              />
            </div>
          </div>

          <div className="slider-group">
            <label>Total Trip Budget</label>
            <div className="slider-wrapper">
              <span className="slider-label">Rs5000</span>
              <input
                type="range"
                min="5000"
                max="30000"
                step="500"
                value={budget}
                onChange={handleSliderChange}
                className="budget-slider"
              />
              <span className="slider-label">Rs30000</span>
            </div>
          </div>

          <div className="action-group">
            <span className="budget-display">Rs{budget.toLocaleString()}</span>
            <button className="primary-btn">Update Plan</button>
          </div>
        </div>

        <h2 className="section-title">Consolidated Trip Plan</h2>

        {/* Main Content Grid */}
        <div className="grid-container">
          {/* Transport Column */}
          <div className="card column-card">
            <h3 className="column-header">Transport</h3>
            <p className="column-subheader">Optimized transport options</p>
            <div className="list-container">
              {transportOptions.map((option) => {
                const Icon = option.icon;
                const isSelected = selectedTransport.id === option.id;
                return (
                  <div
                    key={option.id}
                    className="list-item"
                    onClick={() => setSelectedTransport(option)}
                    style={getActiveStyle(isSelected)}
                  >
                    <div className="icon-box">
                      <Icon size={24} />
                    </div>
                    <div className="item-details">
                      <h4>{option.title}</h4>
                      <p>{option.subtitle}</p>
                    </div>
                    <span className="price text-green">Rs{option.price}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Accommodation Column */}
          <div className="card column-card">
            <h3 className="column-header">Accommodation</h3>
            <p className="column-subheader">Curated stays for your budget</p>
            <div className="list-container">
              {accommodationOptions.map((option) => {
                const Icon = option.icon;
                const isSelected = selectedAccommodation.id === option.id;
                return (
                  <div
                    key={option.id}
                    className="list-item"
                    onClick={() => setSelectedAccommodation(option)}
                    style={getActiveStyle(isSelected)}
                  >
                    <div className={`icon-placeholder ${option.colorClass}`}>
                      <Icon color="white" size={28} />
                    </div>
                    <div className="item-details">
                      <div className="title-row">
                        <h4>{option.title}</h4>
                        <div className="stars">
                          {[...Array(option.stars)].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              fill="#fbbf24"
                              color="#fbbf24"
                            />
                          ))}
                        </div>
                      </div>
                      <p className="location">
                        <span className="pin">📍</span> {option.subtitle}
                      </p>
                      <div className="price-row">
                        <span className="duration">7 Nights</span>
                        <span className="price">{option.rate}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Activities Column */}
          <div className="card column-card relative-col">
            <h3 className="column-header">Activities</h3>
            <p className="column-subheader">Top sights & experiences</p>
            <div className="list-container">
              {activityOptions.map((option) => {
                const Icon = option.icon;
                const isSelected = selectedActivity.id === option.id;
                return (
                  <div
                    key={option.id}
                    className="list-item"
                    onClick={() => setSelectedActivity(option)}
                    style={getActiveStyle(isSelected)}
                  >
                    <div
                      className={`icon-placeholder rect ${option.colorClass}`}
                    >
                      <Icon color="white" size={26} />
                    </div>
                    <div className="item-details">
                      <h4>{option.title}</h4>
                      <p>{option.subtitle}</p>
                    </div>
                    <span className="price text-green">
                      {option.price === 0 ? "Free" : `Rs${option.price}`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dynamic Budget Summary Bar */}
        <div className="card summary-card">
          <div className="summary-header">
            <p>
              <strong>Cost Breakdown:</strong> Transport Rs
              {selectedTransport.price.toLocaleString()}, Accommodation Rs
              {selectedAccommodation.price.toLocaleString()}, Activities Rs
              {selectedActivity.price.toLocaleString()}
            </p>
            <strong
              style={{ color: remainingBudget < 0 ? "#ef4444" : "inherit" }}
            >
              {remainingBudget >= 0
                ? `Remaining: Rs${remainingBudget.toLocaleString()}`
                : `Over Budget: Rs${Math.abs(remainingBudget).toLocaleString()}`}
            </strong>
          </div>

          <div className="progress-bar">
            {selectedTransport.price > 0 && (
              <div
                className="progress-segment segment-transport"
                style={progressStyles.transport}
              >
                Rs{selectedTransport.price}
              </div>
            )}
            {selectedAccommodation.price > 0 && (
              <div
                className="progress-segment segment-accommodation"
                style={progressStyles.accommodation}
              >
                Rs{selectedAccommodation.price}
              </div>
            )}
            {selectedActivity.price > 0 && (
              <div
                className="progress-segment segment-activities"
                style={progressStyles.activities}
              >
                Rs{selectedActivity.price}
              </div>
            )}
            {remainingBudget > 0 && (
              <div
                className="progress-segment segment-remaining"
                style={progressStyles.remaining}
              >
                Rs{remainingBudget.toLocaleString()} Available
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetDashboard;
