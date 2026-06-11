import { useState } from "react";
import { X, Loader2, CheckCircle2 } from "lucide-react";

export default function BookingModal({ vehicle, onClose }) {
  const [formData, setFormData] = useState({ name: "", contact: "" });
  const [otp, setOtp] = useState("");
  const [demoOtp, setDemoOtp] = useState("");
  const [pendingBookingId, setPendingBookingId] = useState(null);
  const [bookingStatus, setBookingStatus] = useState("idle");
  const [step, setStep] = useState("form");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({ name: "", contact: "", otp: "" });

  if (!vehicle) return null;

  const resetState = () => {
    setFormData({ name: "", contact: "" });
    setOtp("");
    setDemoOtp("");
    setPendingBookingId(null);
    setBookingStatus("idle");
    setStep("form");
    setErrorMessage("");
    setFieldErrors({ name: "", contact: "", otp: "" });
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const fmt = (n) => `₹${n?.toLocaleString("en-IN") || 0}/day`;

  const validateForm = () => {
    const nextErrors = { name: "", contact: "", otp: "" };
    if (!formData.name.trim()) nextErrors.name = "Please enter your full name.";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?[0-9]{10,15}$/;
    if (!formData.contact.trim()) {
      nextErrors.contact = "Please enter your email or phone number.";
    } else if (!emailRegex.test(formData.contact.trim()) && !phoneRegex.test(formData.contact.trim().replace(/[-\s]/g, ""))) {
      nextErrors.contact = "Use a valid email or 10–15 digit phone number.";
    }

    setFieldErrors(nextErrors);
    return !nextErrors.name && !nextErrors.contact;
  };

  const validateOtp = () => {
    const nextErrors = { ...fieldErrors, otp: "" };
    if (!otp.trim()) nextErrors.otp = "Enter the 6-digit verification code.";
    else if (!/^\d{6}$/.test(otp.trim())) nextErrors.otp = "OTP must be 6 digits.";
    setFieldErrors(nextErrors);
    return !nextErrors.otp;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setBookingStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vehicleId: vehicle.id || vehicle._id,
          vehicleName: vehicle.name,
          price: vehicle.price,
          customerName: formData.name,
          contactInfo: formData.contact,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        if (data.requiresVerification) {
          setPendingBookingId(data.pendingBookingId);
          setDemoOtp(data.demoOtp || "");
          setStep("verify");
          setBookingStatus("idle");
          return;
        }

        setBookingStatus("success");
        setTimeout(() => {
          handleClose();
        }, 2000);
      } else {
        setBookingStatus("error");
        setErrorMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error booking vehicle:", error);
      setBookingStatus("error");
      setErrorMessage("Unable to connect with the server. Please try again.");
    }
  };

  const handleVerifySubmit = async (e) => {
    e.preventDefault();
    if (!validateOtp()) return;

    setBookingStatus("verifying");
    setErrorMessage("");

    try {
      const response = await fetch("http://localhost:5000/api/bookings/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pendingBookingId, otp }),
      });

      const data = await response.json();

      if (response.ok) {
        setBookingStatus("success");
        setTimeout(() => {
          handleClose();
        }, 2000);
      } else {
        setBookingStatus("error");
        setErrorMessage(data.error || "Invalid verification code. Please try again.");
      }
    } catch (error) {
      console.error("OTP verification error:", error);
      setBookingStatus("error");
      setErrorMessage("Unable to verify OTP. Please try again.");
    }
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={handleClose}>
          <X size={20} />
        </button>

        <div className="modal-header">
          <h2 className="modal-title">Confirm Booking</h2>
          <div className="modal-subtitle">
            <span style={{ color: "#10b981", fontWeight: "700" }}>
              {fmt(vehicle.price)}
            </span>
            <span style={{ margin: "0 8px", opacity: 0.5 }}>•</span>
            <span>{vehicle.name}</span>
          </div>
        </div>

        {bookingStatus === "success" ? (
          <div style={{ textAlign: "center", padding: "2rem 0" }}>
            <CheckCircle2
              size={64}
              color="#10b981"
              style={{
                margin: "0 auto 1.5rem",
                animation: "float 4s ease-in-out infinite",
              }}
            />
            <h3
              style={{
                fontSize: "1.4rem",
                color: "white",
                marginBottom: "0.75rem",
                fontWeight: 700,
              }}
            >
              Booking Confirmed! 🎉
            </h3>
            <p style={{ color: "var(--text-light)", lineHeight: 1.6 }}>
              Your adventure awaits! We'll contact you shortly with all the
              details.
            </p>
          </div>
        ) : step === "verify" ? (
          <form onSubmit={handleVerifySubmit}>
            <div className="form-group">
              <label className="form-label">Enter Verification Code *</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) => {
                  setOtp(e.target.value.replace(/\D/g, "").slice(0, 6));
                  setFieldErrors((prev) => ({ ...prev, otp: "" }));
                }}
                inputMode="numeric"
                autoComplete="one-time-code"
              />
              {fieldErrors.otp && <span style={{ color: "#fca5a5", fontSize: "0.85rem" }}>{fieldErrors.otp}</span>}
            </div>

            <p style={{ color: "var(--text-light)", marginBottom: "1rem" }}>
              We sent a verification code to <strong>{formData.contact}</strong>.
            </p>

            {demoOtp && (
              <div
                style={{
                  padding: "0.75rem",
                  background: "rgba(56, 189, 248, 0.12)",
                  border: "1px solid rgba(56, 189, 248, 0.3)",
                  borderRadius: "8px",
                  color: "#bef264",
                  fontSize: "0.95rem",
                  marginBottom: "1rem",
                }}
              >
                Demo OTP: <strong>{demoOtp}</strong>
              </div>
            )}

            {bookingStatus === "error" && (
              <div
                style={{
                  display: "flex",
                  gap: "0.75rem",
                  padding: "0.75rem",
                  background: "rgba(239, 68, 68, 0.1)",
                  border: "1px solid rgba(239, 68, 68, 0.3)",
                  borderRadius: "8px",
                  color: "#fca5a5",
                  fontSize: "0.9rem",
                  marginBottom: "1rem",
                }}
              >
                <span style={{ marginTop: "2px" }}>⚠️</span>
                <span>{errorMessage || "Invalid verification code. Please try again."}</span>
              </div>
            )}

            <div className="modal-actions">
              <button type="button" className="btn-cancel" onClick={handleClose}>
                Cancel
              </button>
              <button
                type="submit"
                className="btn-confirm"
                disabled={bookingStatus === "verifying"}
              >
                {bookingStatus === "verifying" ? (
                  <>
                    <Loader2 size={20} className="spin" />
                    Verifying...
                  </>
                ) : (
                  "Verify OTP"
                )}
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  setFieldErrors((prev) => ({ ...prev, name: "" }));
                }}
                aria-invalid={Boolean(fieldErrors.name)}
                required
              />
              {fieldErrors.name && <span style={{ color: "#fca5a5", fontSize: "0.85rem" }}>{fieldErrors.name}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Contact Number / Email *</label>
              <input
                type="text"
                className="form-input"
                placeholder="Email or phone number"
                value={formData.contact}
                onChange={(e) => {
                  setFormData({ ...formData, contact: e.target.value });
                  setFieldErrors((prev) => ({ ...prev, contact: "" }));
                }}
                aria-invalid={Boolean(fieldErrors.contact)}
                required
              />
              {fieldErrors.contact && <span style={{ color: "#fca5a5", fontSize: "0.85rem" }}>{fieldErrors.contact}</span>}
            </div>

            {bookingStatus === "error" && (
              <div
                style={{
                  display: "flex",
                  gap: "0.75rem",
                  padding: "0.75rem",
                  background: "rgba(239, 68, 68, 0.1)",
                  border: "1px solid rgba(239, 68, 68, 0.3)",
                  borderRadius: "8px",
                  color: "#fca5a5",
                  fontSize: "0.9rem",
                  marginBottom: "1rem",
                }}
              >
                <span style={{ marginTop: "2px" }}>⚠️</span>
                <span>{errorMessage || "Something went wrong. Please try again."}</span>
              </div>
            )}

            <div className="modal-actions">
              <button type="button" className="btn-cancel" onClick={handleClose}>
                Cancel
              </button>
              <button
                type="submit"
                className="btn-confirm"
                disabled={bookingStatus === "loading"}
              >
                {bookingStatus === "loading" ? (
                  <>
                    <Loader2 size={20} className="spin" />
                    Processing...
                  </>
                ) : (
                  "Confirm Ride"
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
