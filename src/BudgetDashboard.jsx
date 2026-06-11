// Frontend\src\BudgetDashboard.jsx
import { useState, useEffect } from "react";
import {
  Bus,
  Car,
  Bike,
  Tent,
  Hotel,
  Home,
  Mountain,
  Waves,
  MapPin,
  ArrowLeftRight,
  Map as MapIcon,
  Star,
  Compass,
  AlertCircle,
  TrendingUp,
  Pencil,
  Check,
  X,
  Navigation,
} from "lucide-react";
import TiltCard from "./TiltCard";

// Stars Rating Component
const Stars = ({ count }) => (
  <div style={{ display: "flex", gap: "3px", color: "#fbbf24" }}>
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        size={14}
        fill={i < count ? "currentColor" : "none"}
        stroke={i < count ? "none" : "rgba(255,255,255,0.3)"}
      />
    ))}
  </div>
);

// Map Modal Component
const MapModal = ({
  isOpen,
  onClose,
  fromLocation,
  toLocation,
  distance,
  duration,
  onConfirmBooking,
}) => {
  if (!isOpen) return null;

  // Use standard Google Maps embed syntax with parameters matching your route properties
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(fromLocation)}&saddr=${encodeURIComponent(fromLocation)}&daddr=${encodeURIComponent(toLocation)}&output=embed&t=m`;

  return (
    <div className="map-modal-overlay" onClick={onClose}>
      <div className="map-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="map-modal-header">
          <h2>Route Information</h2>
          <button onClick={onClose} className="map-modal-close">
            <X size={24} />
          </button>
        </div>

        <div className="map-modal-body">
          <div className="map-embed-container">
            <iframe
              width="100%"
              height="400"
              style={{ border: 0, borderRadius: "12px" }}
              loading="lazy"
              allowFullScreen=""
              referrerPolicy="no-referrer-when-downgrade"
              src={mapUrl}
            ></iframe>
          </div>

          <div className="route-info-cards">
            <div className="route-info-card">
              <MapPin size={20} />
              <div>
                <div className="route-info-label">Distance</div>
                <div className="route-info-value">
                  {distance ? `${distance} km` : "Calculating..."}
                </div>
              </div>
            </div>
            <div className="route-info-card">
              <Navigation size={20} />
              <div>
                <div className="route-info-label">Estimated Duration</div>
                <div className="route-info-value">
                  {duration || "Calculating..."}
                </div>
              </div>
            </div>
          </div>

          <div className="route-locations">
            <div className="route-location">
              <div className="route-location-label">From</div>
              <div className="route-location-text">{fromLocation}</div>
            </div>
            <div className="route-separator">
              <ArrowLeftRight size={20} />
            </div>
            <div className="route-location">
              <div className="route-location-label">To</div>
              <div className="route-location-text">{toLocation}</div>
            </div>
          </div>

          <button
            className="btn-primary route-search-btn"
            onClick={onConfirmBooking}
          >
            Proceed with Booking
          </button>
        </div>
      </div>
    </div>
  );
};

// Skeleton Loader
const SkeletonItem = () => (
  <div
    className="item-3d"
    style={{
      gap: "1rem",
      padding: "1.25rem",
      background: "rgba(255, 255, 255, 0.03)",
      border: "1px solid rgba(255, 255, 255, 0.05)",
    }}
  >
    <div
      className="skeleton"
      style={{
        width: "48px",
        height: "48px",
        borderRadius: "12px",
        flexShrink: 0,
      }}
    ></div>
    <div
      style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}
    >
      <div className="skeleton" style={{ height: "14px", width: "60%" }}></div>
      <div className="skeleton" style={{ height: "10px", width: "40%" }}></div>
    </div>
  </div>
);

// Sample Data
const transportOptions = [
  {
    id: "t1",
    title: "Luxury Volvo",
    subtitle: "Delhi to Manali",
    price: 1500,
    Icon: Bus,
  },
  {
    id: "t2",
    title: "Private SUV",
    subtitle: "Innova Crysta",
    price: 4000,
    Icon: Car,
  },
  {
    id: "t3",
    title: "Rental Bike",
    subtitle: "Royal Enfield 350",
    price: 1200,
    Icon: Bike,
  },
];

const accommodationOptions = [
  {
    id: "a1",
    title: "Pine View Resort",
    subtitle: "Manali",
    price: 3500,
    stars: 4,
    Icon: Hotel,
  },
  {
    id: "a2",
    title: "Riverside Tents",
    subtitle: "Kasol",
    price: 1200,
    stars: 3,
    Icon: Tent,
  },
  {
    id: "a3",
    title: "Apple Orchard Homestay",
    subtitle: "Jibhi",
    price: 2000,
    stars: 5,
    Icon: Home,
  },
];

const activityOptions = [
  {
    id: "ac1",
    title: "Paragliding",
    subtitle: "Bir Billing",
    price: 2500,
    Icon: Mountain,
  },
  {
    id: "ac2",
    title: "River Rafting",
    subtitle: "Kullu Valley",
    price: 1000,
    Icon: Waves,
  },
  {
    id: "ac3",
    title: "Local Sightseeing",
    subtitle: "Free Exploration",
    price: 0,
    Icon: MapIcon,
  },
];

export default function BudgetDashboard({ onNavigate }) {
  const [budget, setBudget] = useState(() => {
    const saved = localStorage.getItem("travelwise-budget");
    return saved ? Number(saved) : 15000;
  });
  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [tempBudget, setTempBudget] = useState(15000);
  const [isLoading, setIsLoading] = useState(true);
  const [fromLocation, setFromLocation] = useState(
    () => localStorage.getItem("travelwise-from") || "Delhi",
  );
  const [toLocation, setToLocation] = useState(
    () => localStorage.getItem("travelwise-to") || "Manali, Himachal Pradesh",
  );
  const [showMapModal, setShowMapModal] = useState(false);
  const [selTransport, setSelTransport] = useState(transportOptions[0]);
  const [selAccom, setSelAccom] = useState(accommodationOptions[0]);
  const [selActivity, setSelActivity] = useState(activityOptions[0]);

  // Route calculation metadata states passed down to map overlay modal
  const [distance, setDistance] = useState(null);
  const [duration, setDuration] = useState(null);
  const [routeCoords, setRouteCoords] = useState({ from: [], to: [] });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem("travelwise-budget", budget);
    localStorage.setItem("travelwise-from", fromLocation);
    localStorage.setItem("travelwise-to", toLocation);
  }, [budget, fromLocation, toLocation]);

  const swapLocations = () => {
    const temp = fromLocation;
    setFromLocation(toLocation);
    setToLocation(temp);
  };

  const handleBudgetSave = () => {
    const numBudget = Number(tempBudget);
    if (!isNaN(numBudget) && numBudget > 0) {
      setBudget(numBudget);
    }
    setIsEditingBudget(false);
  };

  // Resolving Geocoding through Nominatim OpenStreetMap and serving to Modal
  const handleMapSearch = async () => {
    if (!fromLocation.trim() || !toLocation.trim()) return;

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(fromLocation)}`,
      );
      const fromData = await response.json();

      const response2 = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(toLocation)}`,
      );
      const toData = await response2.json();

      if (fromData.length > 0 && toData.length > 0) {
        const from = fromData[0];
        const to = toData[0];

        const R = 6371;
        const dLat = ((to.lat - from.lat) * Math.PI) / 180;
        const dLon = ((to.lon - from.lon) * Math.PI) / 180;
        const a =
          Math.sin(dLat / 2) * Math.sin(dLat / 2) +
          Math.cos((from.lat * Math.PI) / 180) *
            Math.cos((to.lat * Math.PI) / 180) *
            Math.sin(dLon / 2) *
            Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const dist = Math.round(R * c);

        setDistance(dist);
        setDuration(Math.round(dist / 50) + " hrs");
        setRouteCoords({
          from: [parseFloat(from.lat), parseFloat(from.lon)],
          to: [parseFloat(to.lat), parseFloat(to.lon)],
        });
      }
      setShowMapModal(true);
    } catch (error) {
      console.error("Error evaluating destination coordinates:", error);
      setShowMapModal(true); // fallbacks cleanly
    }
  };

  // Handles confirmation process by passing the data payload safely to the server
  const executeBooking = async () => {
    try {
      const payload = {
        vehicleId: selTransport?.id || "custom-route",
        vehicleName: `${selTransport?.title || "Route Trip"} (${fromLocation} ➔ ${toLocation})`,
        price: totalCost,
        customerName: "Nilaksh Rana", // Automatically linked context
        contactInfo: "Professional Account",
        routeDetails: {
          from: fromLocation,
          to: toLocation,
          distance: distance ? `${distance} km` : "Pending Eval",
          accommodation: selAccom?.title,
          activity: selActivity?.title,
        },
      };

      const response = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        alert(
          `🎉 Success! Your trip booking from ${fromLocation} to ${toLocation} has been confirmed!`,
        );
        setShowMapModal(false);
      } else {
        alert(`Booking Error: ${data.error || "Failed to process request"}`);
      }
    } catch (err) {
      console.error("Failed executing destination travel booking:", err);
      alert(
        "⚠️ Network connectivity error. Unable to connect to Travel Wise backend server.",
      );
    }
  };

  const totalCost =
    (selTransport?.price || 0) +
    (selAccom?.price || 0) +
    (selActivity?.price || 0);
  const remaining = budget - totalCost;
  const isOverBudget = remaining < 0;

  const maxBarValue = Math.max(budget, totalCost);
  const transPct =
    maxBarValue > 0 ? ((selTransport?.price || 0) / maxBarValue) * 100 : 0;
  const accomPct =
    maxBarValue > 0 ? ((selAccom?.price || 0) / maxBarValue) * 100 : 0;
  const actPct =
    maxBarValue > 0 ? ((selActivity?.price || 0) / maxBarValue) * 100 : 0;

  return (
    <div className="dw" style={{ paddingBottom: "3rem" }}>
      <MapModal
        isOpen={showMapModal}
        onClose={() => setShowMapModal(false)}
        fromLocation={fromLocation}
        toLocation={toLocation}
        distance={distance}
        duration={duration}
        onConfirmBooking={executeBooking}
      />

      <div className="container">
        {/* Header Section */}
        <div
          className="header-row"
          style={{
            background:
              "linear-gradient(135deg, rgba(79, 70, 229, 0.1) 0%, rgba(16, 185, 129, 0.05) 100%)",
            padding: "2rem",
            borderRadius: "20px",
            border: "1px solid rgba(79, 70, 229, 0.2)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              flexWrap: "wrap",
            }}
          >
            <div className="icon-badge-glow">
              <Compass color="white" size={28} className="float" />
            </div>
            <div style={{ flex: 1 }}>
              <h1 className="main-title">Plan Your Himalayan Adventure</h1>
              <p
                style={{
                  color: "rgba(255,255,255,0.7)",
                  margin: "0.5rem 0 0 0",
                }}
              >
                Customize your trip and track expenses with our intelligent
                budget planner
              </p>
            </div>
          </div>

          <button
            className="btn-primary explore-rentals-btn"
            onClick={onNavigate}
            style={{
              padding: "12px 24px",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <Car size={18} />
            <span>Explore Fleet</span>
          </button>
        </div>

        {/* Budget Summary Cards */}
        <div className="budget-summary">
          <div className="budget-card budget-card-interactive">
            <div className="budget-label">💰 Budget Limit</div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                height: "44px",
              }}
            >
              {isEditingBudget ? (
                <div
                  style={{
                    display: "flex",
                    gap: "0.5rem",
                    alignItems: "center",
                    width: "100%",
                  }}
                >
                  <input
                    type="number"
                    className="budget-input"
                    value={tempBudget}
                    onChange={(e) => setTempBudget(e.target.value)}
                    autoFocus
                  />
                  <button
                    onClick={handleBudgetSave}
                    className="swap-btn"
                    style={{ width: "32px", height: "32px" }}
                  >
                    <Check size={14} />
                  </button>
                  <button
                    onClick={() => setIsEditingBudget(false)}
                    className="btn-cancel"
                    style={{ padding: "6px" }}
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <>
                  <span className="budget-value">
                    ₹{budget.toLocaleString("en-IN")}
                  </span>
                  <button
                    className="icon-btn-edit"
                    onClick={() => {
                      setTempBudget(budget);
                      setIsEditingBudget(true);
                    }}
                  >
                    <Pencil size={14} />
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="budget-card">
            <div className="budget-label">🎯 Total Cost</div>
            <div
              className={`budget-value ${isOverBudget ? "danger" : "success"}`}
            >
              ₹{totalCost.toLocaleString("en-IN")}
            </div>
          </div>

          <div className="budget-card">
            <div className="budget-label">📊 Remaining</div>
            <div
              className={`budget-value ${isOverBudget ? "danger" : "success"}`}
            >
              {isOverBudget && "−"}₹
              {Math.abs(remaining).toLocaleString("en-IN")}
            </div>
          </div>
        </div>

        {/* Cost Breakdown */}
        <div className="budget-breakdown" style={{ marginBottom: "2rem" }}>
          <h3
            style={{
              marginBottom: "1rem",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <TrendingUp size={20} /> Cost Allocation
          </h3>
          <div className="breakdown-bar">
            {transPct > 0 && (
              <div
                className="breakdown-segment trans"
                style={{ width: `${transPct}%` }}
              ></div>
            )}
            {accomPct > 0 && (
              <div
                className="breakdown-segment accom"
                style={{ width: `${accomPct}%` }}
              ></div>
            )}
            {actPct > 0 && (
              <div
                className="breakdown-segment activity"
                style={{ width: `${actPct}%` }}
              ></div>
            )}
          </div>
          <div
            style={{
              display: "flex",
              gap: "2rem",
              marginTop: "1rem",
              fontSize: "0.9rem",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  background: "#3b82f6",
                  borderRadius: "2px",
                }}
              ></div>
              Transport
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  background: "#10b981",
                  borderRadius: "2px",
                }}
              ></div>
              Accommodation
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  background: "#f59e0b",
                  borderRadius: "2px",
                }}
              ></div>
              Activities
            </div>
          </div>
        </div>

        {isOverBudget && (
          <div
            className="card"
            style={{
              border: "1px solid var(--danger)",
              background: "rgba(239, 68, 68, 0.05)",
              display: "flex",
              gap: "10px",
              padding: "1rem",
              color: "#fca5a5",
              marginBottom: "2rem",
            }}
          >
            <AlertCircle />
            <span>⚠️ Warning: You are currently over budget!</span>
          </div>
        )}

        {/* Location Search with Map */}
        <div
          className="card"
          style={{
            background: "rgba(255,255,255,0.02)",
            padding: "1.5rem",
            borderRadius: "16px",
            border: "1px solid rgba(255,255,255,0.06)",
            marginBottom: "2.5rem",
          }}
        >
          <h3
            style={{
              marginBottom: "1.5rem",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <MapPin size={20} /> Route Planner
          </h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleMapSearch();
            }}
            className="location-section"
            style={{ border: "none", padding: 0 }}
          >
            <div className="location-input-group">
              <label className="location-label">From Location</label>
              <input
                type="text"
                className="location-input"
                value={fromLocation}
                onChange={(e) => setFromLocation(e.target.value)}
                placeholder="e.g. Delhi, Chandigarh"
              />
            </div>

            <button
              type="button"
              className="swap-btn"
              onClick={swapLocations}
              title="Swap locations"
            >
              <ArrowLeftRight size={18} />
            </button>

            <div className="location-input-group">
              <label className="location-label">To Location</label>
              <input
                type="text"
                className="location-input"
                value={toLocation}
                onChange={(e) => setToLocation(e.target.value)}
                placeholder="e.g. Manali, Kasol, Jibhi"
              />
            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{
                padding: "12px 24px",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                border: "none",
                cursor: "pointer",
                height: "fit-content",
                marginTop: "auto",
              }}
            >
              <MapIcon size={16} />
              <span>View Route</span>
            </button>
          </form>
        </div>

        {/* Options Grid */}
        <div className="grid">
          {/* Transport */}
          <div>
            <h3
              style={{
                marginBottom: "1rem",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              🚗 Transport
            </h3>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
              }}
            >
              {isLoading ? (
                <SkeletonItem />
              ) : (
                transportOptions.map((item) => {
                  const SelectedIcon = item.Icon;
                  return (
                    <TiltCard
                      key={item.id}
                      className={`item-3d ${selTransport?.id === item.id ? "selected" : ""}`}
                      onClick={() => setSelTransport(item)}
                    >
                      <SelectedIcon size={20} />
                      <div style={{ flex: 1 }}>
                        <strong>{item.title}</strong>
                        <div style={{ fontSize: "0.8rem", opacity: 0.7 }}>
                          {item.subtitle}
                        </div>
                      </div>
                      <span style={{ fontWeight: "600", color: "#10b981" }}>
                        ₹{item.price}
                      </span>
                    </TiltCard>
                  );
                })
              )}
            </div>
          </div>

          {/* Accommodation */}
          <div>
            <h3
              style={{
                marginBottom: "1rem",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              🏨 Accommodation
            </h3>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
              }}
            >
              {isLoading ? (
                <SkeletonItem />
              ) : (
                accommodationOptions.map((item) => (
                  <TiltCard
                    key={item.id}
                    className={`item-3d ${selAccom?.id === item.id ? "selected" : ""}`}
                    onClick={() => setSelAccom(item)}
                  >
                    <item.Icon size={20} />
                    <div style={{ flex: 1 }}>
                      <strong>{item.title}</strong>
                      <Stars count={item.stars} />
                    </div>
                    <span style={{ fontWeight: "600", color: "#10b981" }}>
                      ₹{item.price}
                    </span>
                  </TiltCard>
                ))
              )}
            </div>
          </div>

          {/* Activities */}
          <div>
            <h3
              style={{
                marginBottom: "1rem",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              🏔️ Activities
            </h3>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
              }}
            >
              {isLoading ? (
                <SkeletonItem />
              ) : (
                activityOptions.map((item) => (
                  <TiltCard
                    key={item.id}
                    className={`item-3d ${selActivity?.id === item.id ? "selected" : ""}`}
                    onClick={() => setSelActivity(item)}
                  >
                    <item.Icon size={20} />
                    <div style={{ flex: 1 }}>
                      <strong>{item.title}</strong>
                      <div style={{ fontSize: "0.8rem", opacity: 0.7 }}>
                        {item.subtitle}
                      </div>
                    </div>
                    <span style={{ fontWeight: "600", color: "#10b981" }}>
                      {item.price === 0 ? "Free" : `₹${item.price}`}
                    </span>
                  </TiltCard>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
