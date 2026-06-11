import { useState } from "react";
import { Map, Mail, Phone, Heart, ChevronRight, ArrowUp } from "lucide-react";

export default function Footer() {
  const [hoveredLink, setHoveredLink] = useState(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [newsletterError, setNewsletterError] = useState("");

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedEmail) {
      setNewsletterError("Please enter your email address.");
      return;
    }

    if (!emailRegex.test(trimmedEmail)) {
      setNewsletterError("Please enter a valid email address.");
      return;
    }

    setNewsletterError("");
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="main-footer">
      {/* Newsletter Section */}
      <div className="newsletter-section">
        <div className="container">
          <div className="newsletter-card">
            <div className="newsletter-content">
              <h3 className="newsletter-title">Subscribe to Our Newsletter</h3>
              <p className="newsletter-desc">
                Get exclusive travel tips, destination guides, and special
                offers delivered to your inbox
              </p>
            </div>
            <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
              <div className="newsletter-input-group">
                <input
                  type="email"
                  placeholder="Enter your email..."
                  className="newsletter-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="newsletter-btn">
                  {subscribed ? "✓ Subscribed!" : "Subscribe"}
                </button>
              </div>
              {newsletterError && (
                <p style={{ color: "#fca5a5", fontSize: "0.9rem", marginTop: "0.5rem" }}>{newsletterError}</p>
              )}
              {subscribed && !newsletterError && (
                <p style={{ color: "#bbf7d0", fontSize: "0.9rem", marginTop: "0.5rem" }}>
                  Thanks for subscribing! Travel tips are on the way.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Top Section */}
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-col brand-col">
            <div className="footer-brand">
              <div className="icon-box footer-logo-bg">
                <Map size={24} color="white" />
              </div>
              <div>
                <h3 className="footer-logo-text">Travel Wise</h3>
                <p className="brand-tagline">
                  Your Himalayan Adventure Companion
                </p>
              </div>
            </div>
            <p className="footer-desc">
              Your ultimate companion for Himalayan escapes. Plan trips, track
              budgets, and book the perfect ride for your next adventure. We
              make travel planning simple and accessible.
            </p>
            <div className="social-row">
              {[
                { icon: Mail, label: "Email", color: "#10b981", href: "mailto:support@travelwise.com" },
                { icon: Map, label: "Location", color: "#3b82f6", href: "https://maps.google.com/?q=Manali,Himachal+Pradesh" },
                { icon: Heart, label: "Support", color: "#ef4444", href: "#faq" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="social-link"
                  aria-label={social.label}
                  title={social.label}
                  onMouseEnter={() => setHoveredLink(social.label)}
                  onMouseLeave={() => setHoveredLink(null)}
                  style={{
                    background:
                      hoveredLink === social.label
                        ? social.color
                        : "rgba(255, 255, 255, 0.05)",
                    borderColor:
                      hoveredLink === social.label
                        ? social.color
                        : "rgba(255, 255, 255, 0.1)",
                  }}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="footer-col">
            <h4 className="footer-title">Explore</h4>
            <ul className="footer-links">
              {[
                { label: "Dashboard", href: "#dashboard" },
                { label: "Vehicle Rentals", href: "#rentals" },
                { label: "Destinations", href: "#destinations" },
                { label: "Travel Guides", href: "#faq" },
                { label: "Safety Tips", href: "#faq" },
              ].map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="footer-link">
                    <ChevronRight size={14} /> {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="footer-col">
            <h4 className="footer-title">Company</h4>
            <ul className="footer-links">
              {[
                { label: "About Us", href: "#dashboard" },
                { label: "Our Team", href: "#faq" },
                { label: "Careers", href: "mailto:careers@travelwise.com" },
                { label: "Blog", href: "#destinations" },
                { label: "Press Kit", href: "mailto:press@travelwise.com" },
              ].map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="footer-link">
                    <ChevronRight size={14} /> {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Column */}
          <div className="footer-col">
            <h4 className="footer-title">Support</h4>
            <ul className="footer-links">
              {[
                { label: "Help Center", href: "#faq" },
                { label: "Contact Us", href: "mailto:support@travelwise.com" },
                { label: "Privacy Policy", href: "#dashboard" },
                { label: "Terms of Service", href: "#dashboard" },
                { label: "FAQs", href: "#faq" },
              ].map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="footer-link">
                    <ChevronRight size={14} /> {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="footer-col">
            <h4 className="footer-title">Contact Us</h4>
            <div className="contact-items">
              <div className="contact-item">
                <Mail size={18} className="contact-icon" />
                <div>
                  <div className="contact-label">Email</div>
                  <span>support@travelwise.com</span>
                </div>
              </div>
              <div className="contact-item">
                <Phone size={18} className="contact-icon" />
                <div>
                  <div className="contact-label">Phone</div>
                  <span>+91 98765 43210</span>
                </div>
              </div>
              <div className="contact-item">
                <Map size={18} className="contact-icon" />
                <div>
                  <div className="contact-label">Location</div>
                  <span>Manali, Himachal Pradesh, India</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Section - Stats */}
        <div className="footer-stats">
          <div className="stat-box">
            <div className="stat-number">15K+</div>
            <div className="stat-label">Happy Travelers</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">250+</div>
            <div className="stat-label">Vehicles</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">50+</div>
            <div className="stat-label">Routes</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Support</div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <div className="footer-bottom-left">
            <p className="copyright">
              &copy; {new Date().getFullYear()} Travel Wise. All rights
              reserved.
            </p>
          </div>
          <div className="footer-bottom-center">
            <p className="made-with-love">
              Made with{" "}
              <Heart size={14} className="heart-icon" fill="#ef4444" /> in the
              Himalayas
            </p>
          </div>
          <button
            className="scroll-top-btn"
            onClick={scrollToTop}
            title="Back to top"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
}
