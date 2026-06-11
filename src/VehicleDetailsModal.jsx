import { X, CheckCircle2, Users, Cog, Fuel, Zap } from "lucide-react";

export default function VehicleDetailsModal({ vehicle, onClose, onBookNow }) {
  if (!vehicle) return null;

  const fmt = (n) => `₹${n?.toLocaleString("en-IN") || 0}/day`;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-card details-card"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose}>
          <X size={20} />
        </button>

        {/* Vehicle Image */}
        {vehicle.image && (
          <div className="details-img-container">
            <img
              src={vehicle.image}
              alt={vehicle.name}
              className="details-img"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src =
                  "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&q=80";
              }}
            />
            <div className="floating-price">{fmt(vehicle.price)}</div>
          </div>
        )}

        {/* Header Info */}
        <div className="modal-header" style={{ marginBottom: "1.5rem" }}>
          <h2
            className="modal-title"
            style={{ fontSize: "2rem", marginBottom: "0.5rem" }}
          >
            {vehicle.name}
          </h2>
          <p className="vehicle-type">{vehicle.type}</p>
        </div>

        {/* Quick Specs Grid */}
        <div className="specs-grid-large">
          {vehicle.seats && (
            <div className="spec-box">
              <Users
                size={20}
                style={{ marginBottom: "0.5rem", opacity: 0.8 }}
              />
              <span className="spec-box-lbl">Capacity</span>
              <span className="spec-box-val">{vehicle.seats} Seats</span>
            </div>
          )}
          <div className="spec-box">
            <Cog size={20} style={{ marginBottom: "0.5rem", opacity: 0.8 }} />
            <span className="spec-box-lbl">Transmission</span>
            <span className="spec-box-val">{vehicle.gear}</span>
          </div>
          <div className="spec-box">
            <Fuel size={20} style={{ marginBottom: "0.5rem", opacity: 0.8 }} />
            <span className="spec-box-lbl">Fuel Type</span>
            <span className="spec-box-val">{vehicle.fuel}</span>
          </div>
          {vehicle.engine && (
            <div className="spec-box">
              <Zap size={20} style={{ marginBottom: "0.5rem", opacity: 0.8 }} />
              <span className="spec-box-lbl">Engine</span>
              <span className="spec-box-val">{vehicle.engine}</span>
            </div>
          )}
        </div>

        {/* Description */}
        <div style={{ marginTop: "1.5rem" }}>
          <h4 className="details-section-title">About this vehicle</h4>
          <p className="details-desc">{vehicle.description}</p>
        </div>

        {/* Features */}
        {vehicle.features && vehicle.features.length > 0 && (
          <div style={{ marginTop: "1.5rem" }}>
            <h4 className="details-section-title">Key Features</h4>
            <div className="details-features">
              {vehicle.features.map((feature, idx) => (
                <span key={idx} className="feature-badge">
                  <CheckCircle2 size={14} />
                  {feature}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="modal-actions" style={{ marginTop: "2rem" }}>
          <button type="button" className="btn-cancel" onClick={onClose}>
            Back
          </button>
          <button
            type="button"
            className="btn-confirm"
            onClick={() => onBookNow(vehicle)}
          >
            Proceed to Booking
          </button>
        </div>
      </div>
    </div>
  );
}
