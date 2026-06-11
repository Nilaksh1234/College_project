import { useState } from "react";
import { Star, Send, AlertCircle, CheckCircle2, Heart } from "lucide-react";

export default function Review({ onSubmitReview, showTitle = true }) {
  const [form, setForm] = useState({
    name: "",
    location: "",
    rating: 5,
    image: "",
    text: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const validateForm = () => {
    if (!form.name.trim()) return "Please enter your name.";
    if (!form.text.trim()) return "Please tell us about your experience.";
    if (form.text.trim().length < 10)
      return "Review must be at least 10 characters.";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validateForm();
    if (error) {
      setSubmitStatus({ type: "error", message: error });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const newReview = {
        id: Date.now(),
        name: form.name.trim(),
        location: form.location.trim() || "Traveler",
        rating: Number(form.rating) || 5,
        text: form.text.trim(),
        image: form.image.trim() || "/t/anu.jpg",
      };

      if (onSubmitReview) {
        onSubmitReview(newReview);
      }

      setForm({ name: "", location: "", rating: 5, image: "", text: "" });
      setSubmitStatus({
        type: "success",
        message: "Thank you! Your review has been posted.",
      });

      setTimeout(() => setSubmitStatus(null), 3000);
    } catch (err) {
      setSubmitStatus({
        type: "error",
        message: "Failed to submit review. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="review-form-card">
      {showTitle && (
        <div style={{ marginBottom: "1.5rem" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "0.5rem",
            }}
          >
            <div
              style={{
                padding: "0.6rem 1rem",
                background: "linear-gradient(135deg, #10b981, #34d399)",
                borderRadius: "8px",
                color: "white",
                fontWeight: 600,
                fontSize: "0.9rem",
              }}
            >
              ✨ Share Your Story
            </div>
          </div>
          <h3 className="review-form-title">Leave Your Review</h3>
          <p className="review-form-subtitle">
            Help fellow travelers by sharing your authentic experience with
            Travel Wise
          </p>
        </div>
      )}

      <form className="review-form" onSubmit={handleSubmit}>
        {/* Name and Location Row */}
        <div className="review-form-grid">
          <div>
            <label
              style={{
                fontSize: "0.8rem",
                color: "#cbd5e1",
                fontWeight: 600,
                display: "block",
                marginBottom: "0.5rem",
              }}
            >
              Your Name *
            </label>
            <input
              className="review-input"
              type="text"
              placeholder="Enter your name"
              value={form.name}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, name: e.target.value }))
              }
              disabled={isSubmitting}
              required
            />
          </div>
          <div>
            <label
              style={{
                fontSize: "0.8rem",
                color: "#cbd5e1",
                fontWeight: 600,
                display: "block",
                marginBottom: "0.5rem",
              }}
            >
              City / Location
            </label>
            <input
              className="review-input"
              type="text"
              placeholder="Your city"
              value={form.location}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, location: e.target.value }))
              }
              disabled={isSubmitting}
            />
          </div>
        </div>

        {/* Rating and Image URL Row */}
        <div className="review-form-grid">
          <div>
            <label
              style={{
                fontSize: "0.8rem",
                color: "#cbd5e1",
                fontWeight: 600,
                display: "block",
                marginBottom: "0.5rem",
              }}
            >
              Your Rating ⭐
            </label>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                background: "rgba(15, 23, 42, 0.45)",
                borderRadius: "12px",
                padding: "0.85rem 0.95rem",
                border: "1px solid rgba(79, 70, 229, 0.2)",
              }}
            >
              <select
                value={form.rating}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    rating: Number(e.target.value),
                  }))
                }
                disabled={isSubmitting}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "white",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  outline: "none",
                  flex: 1,
                }}
              >
                {[5, 4, 3, 2, 1].map((value) => (
                  <option
                    key={value}
                    value={value}
                    style={{ color: "#111827" }}
                  >
                    {"⭐".repeat(value)} {value} Star{value !== 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label
              style={{
                fontSize: "0.8rem",
                color: "#cbd5e1",
                fontWeight: 600,
                display: "block",
                marginBottom: "0.5rem",
              }}
            >
              Photo URL (Optional)
            </label>
            <input
              className="review-input"
              type="url"
              placeholder="https://example.com/photo.jpg"
              value={form.image}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, image: e.target.value }))
              }
              disabled={isSubmitting}
            />
          </div>
        </div>

        {/* Review Text */}
        <div>
          <label
            style={{
              fontSize: "0.8rem",
              color: "#cbd5e1",
              fontWeight: 600,
              display: "block",
              marginBottom: "0.5rem",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>Your Review *</span>
            <span style={{ fontSize: "0.75rem", opacity: 0.7 }}>
              {form.text.length}/500
            </span>
          </label>
          <textarea
            className="review-textarea"
            rows="4"
            placeholder="Describe your experience... (at least 10 characters)"
            value={form.text}
            onChange={(e) => {
              if (e.target.value.length <= 500) {
                setForm((prev) => ({ ...prev, text: e.target.value }));
              }
            }}
            disabled={isSubmitting}
            required
            style={{
              borderColor:
                form.text.length > 0
                  ? "rgba(16, 185, 129, 0.4)"
                  : "rgba(129, 140, 248, 0.25)",
            }}
          />
        </div>

        {/* Status Messages */}
        {submitStatus && (
          <div
            style={{
              display: "flex",
              gap: "0.75rem",
              padding: "0.85rem",
              background:
                submitStatus.type === "success"
                  ? "rgba(16, 185, 129, 0.12)"
                  : "rgba(239, 68, 68, 0.12)",
              border:
                submitStatus.type === "success"
                  ? "1px solid rgba(16, 185, 129, 0.3)"
                  : "1px solid rgba(239, 68, 68, 0.3)",
              borderRadius: "8px",
              color: submitStatus.type === "success" ? "#86efac" : "#fca5a5",
              fontSize: "0.9rem",
              alignItems: "center",
              animation: "slideDown 0.3s ease-out",
            }}
          >
            {submitStatus.type === "success" ? (
              <CheckCircle2 size={18} />
            ) : (
              <AlertCircle size={18} />
            )}
            <span>{submitStatus.message}</span>
          </div>
        )}

        {/* Submit Button */}
        <button
          className="review-submit-btn"
          type="submit"
          disabled={isSubmitting}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.6rem",
            opacity: isSubmitting ? 0.7 : 1,
            cursor: isSubmitting ? "not-allowed" : "pointer",
            transition: "all 0.3s ease",
            transform: isSubmitting ? "scale(0.98)" : "scale(1)",
          }}
        >
          {isSubmitting ? (
            <>
              <div
                style={{
                  animation: "spin 1s linear infinite",
                  display: "flex",
                }}
              >
                ⏳
              </div>
              Posting...
            </>
          ) : (
            <>
              <Heart size={18} />
              Share Your Story
            </>
          )}
        </button>
      </form>
    </div>
  );
}
