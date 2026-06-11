import { useState, useEffect, useMemo } from "react";
import {
  ArrowLeft,
  Car,
  Bike,
  Users,
  Cog,
  Fuel,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import BookingModal from "./BookingModal";
import VehicleDetailsModal from "./VehicleDetailsModal";
import TiltCard from "./TiltCard";

const carOptions = [
  {
    id: "c1",
    name: "Mahindra Thar",
    type: "4x4 SUV",
    price: 3500,
    seats: 4,
    gear: "Manual",
    fuel: "Diesel",
    engine: "2.2L mHawk",
    description:
      "The ultimate off-road icon. Built to conquer the tough Himalayan terrains with absolute ease. Features high ground clearance, heavy-duty suspension, and a rugged interior perfect for Spiti or Rohtang pass trips.",
    features: [
      "4x4 Drivetrain",
      "Convertible Top",
      "Hill Hold Control",
      "All-Terrain Tyres",
    ],
    image: "/Car/thar.avif",
  },
  {
    id: "c2",
    name: "Hyundai Creta",
    type: "Compact SUV",
    price: 2800,
    seats: 5,
    gear: "Automatic",
    fuel: "Petrol",
    engine: "1.5L MPi",
    description:
      "A premium compact SUV offering an incredibly smooth ride for long highway cruises. Perfect for family trips to Shimla or Manali, offering massive boot space and top-notch cabin comfort.",
    features: [
      "Panoramic Sunroof",
      "Bose Audio System",
      "Ventilated Seats",
      "Cruise Control",
    ],
    image: "/Car/creata.avif",
  },
  {
    id: "c3",
    name: "Maruti Swift",
    type: "Hatchback",
    price: 1500,
    seats: 5,
    gear: "Manual",
    fuel: "Petrol",
    engine: "1.2L DualJet",
    description:
      "Peppy, reliable, and highly fuel-efficient. The Swift is incredibly easy to drive on narrow mountain roads and effortless to park in crowded tourist towns.",
    features: [
      "High Mileage",
      "Apple CarPlay/Android Auto",
      "Compact Size",
      "ABS with EBD",
    ],
    image: "/Car/swift.avif",
  },
  {
    id: "c4",
    name: "Toyota Innova",
    type: "MUV",
    price: 4000,
    seats: 7,
    gear: "Manual",
    fuel: "Diesel",
    engine: "2.4L GD",
    description:
      "The undisputed king of group travel. If you have a large family or group of friends, nothing beats the comfort, reliability, and space of the Innova for long mountain journeys.",
    features: [
      "Captain Seats",
      "Rear AC Vents",
      "Massive Legroom",
      "Unmatched Reliability",
    ],
    image: "/Car/innova.avif",
  },
];

const bikeOptions = [
  {
    id: "b1",
    name: "Royal Enfield Classic 350",
    type: "Cruiser",
    price: 1200,
    gear: "Manual",
    fuel: "Petrol",
    engine: "349cc J-series",
    description:
      "The quintessential Himalayan cruiser. The Classic 350 provides massive low-end torque, making ascending steep inclines feel effortless. A must-have for the true motorcycling enthusiast.",
    features: [
      "Comfortable Upright Posture",
      "Heavy-duty Chassis",
      "Iconic Thump",
      "Pillion Comfort",
    ],
    image: "/Bike/enfield.avif",
  },
  {
    id: "b2",
    name: "KTM Duke 200",
    type: "Sports",
    price: 1500,
    gear: "Manual",
    fuel: "Petrol",
    engine: "199.5cc Liquid Cooled",
    description:
      "Aggressive, lightweight, and incredibly sharp. The Duke 200 handles mountain corners like a dream, offering a thrilling and responsive ride.",
    features: [
      "Dual Channel ABS",
      "WP USD Forks",
      "Digital Console",
      "Lightweight Frame",
    ],
    image: "/Bike/ktm 200.avif",
  },
  {
    id: "b3",
    name: "Honda Activa 6G",
    type: "Scooter",
    price: 600,
    gear: "Automatic",
    fuel: "Petrol",
    engine: "109cc HET",
    description:
      "The perfect companion for local sightseeing. Avoid the hassle of gears and easily navigate through local markets, tight alleys, and short trips to nearby cafes.",
    features: [
      "Gearless Comfort",
      "Under-seat Storage",
      "Telescopic Suspension",
      "High Mileage",
    ],
    image: "/Bike/activa.avif",
  },
  {
    id: "b4",
    name: "Bajaj Avenger 220",
    type: "Cruiser",
    price: 1000,
    gear: "Manual",
    fuel: "Petrol",
    engine: "220cc Oil Cooled",
    description:
      "A laid-back cruiser with a very low seat height. Great for riders who prefer a relaxed posture for long hours on the saddle while taking in the scenic views.",
    features: [
      "Low Seat Height",
      "Wide Rear Tyre",
      "Windshield",
      "Forward-set Footpegs",
    ],
    image: "/Bike/bajaj 220.avif",
  },
  {
    id: "b5",
    name: "Bajaj Pulsar NS 160",
    type: "Naked Sports",
    price: 900,
    gear: "Manual",
    fuel: "Petrol",
    engine: "160.3cc Twin Spark",
    description:
      "A well-balanced machine offering punchy performance and a perimeter frame that provides excellent stability on curvy mountain roads.",
    features: [
      "Perimeter Frame",
      "Oil Cooled",
      "Aggressive Styling",
      "Mono-shock Suspension",
    ],
    image: "/Bike/ns.avif",
  },
  {
    id: "b6",
    name: "KTM Adventure 390",
    type: "Adventure",
    price: 1200,
    gear: "Manual",
    fuel: "Petrol",
    engine: "373cc Liquid Cooled",
    description:
      "The ultimate adventure tourer. Built specifically to handle off-road trails, river crossings, and rough patches with long-travel suspension and advanced electronics.",
    features: [
      "TFT Display",
      "Cornering ABS",
      "Long-travel Suspension",
      "Riding Modes",
    ],
    image: "/Bike/adv390.webp",
  },
];

const fmt = (n) => `₹${n.toLocaleString("en-IN")}/day`;

export default function RentalPage({ onNavigateBack }) {
  const [activeTab, setActiveTab] = useState("bikes");
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("price");

  const [selectedVehicleForBooking, setSelectedVehicleForBooking] =
    useState(null);
  const [selectedVehicleForDetails, setSelectedVehicleForDetails] =
    useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [activeTab]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setIsLoading(true);
  };

  const handleBookFromDetails = (vehicle) => {
    setSelectedVehicleForDetails(null);
    setSelectedVehicleForBooking(vehicle);
  };

  const currentVehicles = useMemo(() => {
    const source = activeTab === "cars" ? carOptions : bikeOptions;
    const query = searchQuery.trim().toLowerCase();

    const filtered = source.filter((vehicle) => {
      const haystack =
        `${vehicle.name} ${vehicle.type} ${vehicle.fuel} ${vehicle.gear}`.toLowerCase();
      return haystack.includes(query);
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "price") return a.price - b.price;
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "rating") return (b.seats || 0) - (a.seats || 0);
      return 0;
    });
  }, [activeTab, searchQuery, sortBy]);

  return (
    <div style={{ minHeight: "100vh", paddingBottom: "3rem" }}>
      <div className="container">
        {/* Header Section */}
        <div className="rental-header">
          <button
            onClick={onNavigateBack}
            className="btn-back"
            aria-label="Go back to dashboard"
          >
            <ArrowLeft size={20} />
            <span>Back to Dashboard</span>
          </button>

          <div style={{ flex: 1 }}>
            <h1 className="main-title">Fleet Rentals</h1>
            <p
              style={{ color: "rgba(255,255,255,0.7)", margin: "0.5rem 0 0 0" }}
            >
              Choose the perfect vehicle for your Himalayan adventure
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="rental-tabs">
          <button
            className={`tab-btn ${activeTab === "bikes" ? "active" : ""}`}
            onClick={() => handleTabChange("bikes")}
          >
            <Bike size={18} />
            <span>Bikes & Scooters</span>
          </button>
          <button
            className={`tab-btn ${activeTab === "cars" ? "active" : ""}`}
            onClick={() => handleTabChange("cars")}
          >
            <Car size={18} />
            <span>Cars & SUVs</span>
          </button>
        </div>

        {/* Search & Filter */}
        <div className="rental-controls">
          <label className="search-box">
            <Search size={16} color="#cbd5e1" />
            <input
              aria-label="Search vehicles"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, type or fuel..."
              style={{
                background: "transparent",
                border: "none",
                color: "white",
                width: "100%",
                outline: "none",
              }}
            />
          </label>
          <label className="sort-box">
            <SlidersHorizontal size={16} />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort vehicles"
              style={{
                background: "transparent",
                color: "white",
                border: "none",
                outline: "none",
              }}
            >
              <option value="price" style={{ color: "#111827" }}>
                Price: Low to High
              </option>
              <option value="name" style={{ color: "#111827" }}>
                Name: A to Z
              </option>
              <option value="rating" style={{ color: "#111827" }}>
                Capacity
              </option>
            </select>
          </label>
        </div>

        {/* Vehicles Grid */}
        <div className="rental-grid">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, index) => (
              <div
                key={`skel-${index}`}
                className="card rental-card"
                style={{
                  pointerEvents: "none",
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <div className="skeleton skeleton-img"></div>
                <div
                  className="skeleton skeleton-text"
                  style={{
                    width: "60%",
                    height: "22px",
                    marginBottom: "8px",
                  }}
                ></div>
                <div
                  className="skeleton skeleton-text"
                  style={{
                    width: "40%",
                    height: "14px",
                    marginBottom: "24px",
                  }}
                ></div>
                <div className="specs-grid">
                  <div
                    className="spec-item skeleton"
                    style={{
                      height: "32px",
                      border: "none",
                      background: "rgba(203, 213, 225, 0.4)",
                    }}
                  ></div>
                  <div
                    className="spec-item skeleton"
                    style={{
                      height: "32px",
                      border: "none",
                      background: "rgba(203, 213, 225, 0.4)",
                    }}
                  ></div>
                  <div
                    className="spec-item skeleton"
                    style={{
                      height: "32px",
                      border: "none",
                      background: "rgba(203, 213, 225, 0.4)",
                    }}
                  ></div>
                </div>
                <div
                  className="skeleton"
                  style={{
                    height: "42px",
                    width: "100%",
                    borderRadius: "10px",
                  }}
                ></div>
              </div>
            ))
          ) : currentVehicles.length === 0 ? (
            <div
              className="card"
              style={{
                gridColumn: "1 / -1",
                textAlign: "center",
                padding: "3rem 2rem",
              }}
            >
              <p
                style={{
                  color: "white",
                  fontWeight: 700,
                  marginBottom: "0.5rem",
                  fontSize: "1.2rem",
                }}
              >
                No vehicles found
              </p>
              <p style={{ color: "var(--text-light)" }}>
                Try adjusting your search or filter criteria
              </p>
            </div>
          ) : (
            currentVehicles.map((vehicle, index) => (
              <TiltCard
                key={vehicle.id}
                className="card rental-card"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  padding: "1.5rem",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                {vehicle.image ? (
                  <div
                    className="vehicle-img-wrapper"
                    onClick={() => setSelectedVehicleForDetails(vehicle)}
                    style={{ cursor: "pointer" }}
                    title="Click to view details"
                  >
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      className="vehicle-img"
                      loading="lazy"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src =
                          "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=500&q=80";
                      }}
                    />
                    <div className="price-tag floating-price">
                      {fmt(vehicle.price)}
                    </div>
                  </div>
                ) : (
                  <div
                    className="card-header"
                    onClick={() => setSelectedVehicleForDetails(vehicle)}
                    style={{ cursor: "pointer" }}
                  >
                    <div
                      className={`icon-pill ${
                        activeTab === "cars" ? "grad-blue" : "grad-orange"
                      }`}
                    >
                      {activeTab === "cars" ? (
                        <Car color="white" size={28} />
                      ) : (
                        <Bike color="white" size={28} />
                      )}
                    </div>
                    <div className="price-tag">{fmt(vehicle.price)}</div>
                  </div>
                )}

                <h3 className="vehicle-name">{vehicle.name}</h3>
                <p className="vehicle-type">{vehicle.type}</p>

                <div className="specs-grid">
                  {vehicle.seats && (
                    <div className="spec-item">
                      <Users size={14} /> <span>{vehicle.seats} Seats</span>
                    </div>
                  )}
                  <div className="spec-item">
                    <Cog size={14} /> <span>{vehicle.gear}</span>
                  </div>
                  <div className="spec-item">
                    <Fuel size={14} /> <span>{vehicle.fuel}</span>
                  </div>
                </div>

                <button
                  className="book-btn"
                  onClick={() => setSelectedVehicleForBooking(vehicle)}
                >
                  Book Now
                </button>
              </TiltCard>
            ))
          )}
        </div>
      </div>

      {/* Details Modal */}
      <VehicleDetailsModal
        vehicle={selectedVehicleForDetails}
        onClose={() => setSelectedVehicleForDetails(null)}
        onBookNow={handleBookFromDetails}
      />

      {/* Booking Modal */}
      <BookingModal
        vehicle={selectedVehicleForBooking}
        onClose={() => setSelectedVehicleForBooking(null)}
      />
    </div>
  );
}
