import { useState } from "react";
import "./App.css";
import {
  Menu,
  X,
  Home,
  Car,
  Map,
  MessageSquareQuote,
  Compass,
} from "lucide-react";
import BudgetDashboard from "./BudgetDashboard";
import RentalPage from "./RentalPage";
import Testimonials from "./Testimonials";
import FeaturedDestinations from "./FeaturedDestinations";
import Stats from "./Stats";
import TravelHighlights from "./TravelHighlights";
import FAQ from "./Faq";
import Footer from "./Footer";

export const logUserAction = async (actionType, metadata = {}) => {
  try {
    await fetch("http://localhost:5000/api/logs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ actionType, metadata }),
    });
  } catch (err) {
    console.error("Telemetry failed log transmission:", err);
  }
};

const App = () => {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [isNavOpen, setIsNavOpen] = useState(false);

  const navItems = [
    { key: "dashboard", label: "Dashboard", icon: Home },
    { key: "rentals", label: "Rentals", icon: Car },
    { key: "destinations", label: "Places", icon: Map },
    { key: "reviews", label: "Reviews", icon: MessageSquareQuote },
  ];

  const handleNavClick = (page, sectionId = "") => {
    logUserAction("NAVBAR_CLICK", {
      destinationPage: page,
      targetSection: sectionId,
    });

    setCurrentPage(page);
    setIsNavOpen(false);

    if (sectionId) {
      setTimeout(() => {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
    >
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-container">
          <button
            className="nav-brand"
            type="button"
            onClick={() => handleNavClick("dashboard")}
            aria-label="Go to homepage"
          >
            <Compass
              size={24}
              style={{ animation: "float 4s ease-in-out infinite" }}
            />
            <span>Travel Wise</span>
          </button>

          <div className="nav-links-desktop">
            {navItems.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                className={`nav-link nav-link-chip ${
                  currentPage === key ||
                  (key === "reviews" && currentPage === "dashboard")
                    ? "active"
                    : ""
                }`}
                type="button"
                onClick={() =>
                  handleNavClick(
                    key === "reviews" ? "dashboard" : key,
                    key === "reviews" ? "testimonials" : "",
                  )
                }
              >
                <Icon size={16} />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <button
            className="nav-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={isNavOpen}
            onClick={() => setIsNavOpen(!isNavOpen)}
          >
            {isNavOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {isNavOpen && (
            <div id="mobile-nav-menu" className="pop-down-menu">
              {navItems.map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  className={`nav-link ${currentPage === key ? "active" : ""}`}
                  type="button"
                  onClick={() =>
                    handleNavClick(
                      key === "reviews" ? "dashboard" : key,
                      key === "reviews"
                        ? "testimonials"
                        : key === "destinations"
                          ? "destinations"
                          : "",
                    )
                  }
                >
                  <Icon size={18} /> {label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Page Content */}
      <main style={{ flex: 1 }}>
        {currentPage === "dashboard" ? (
          <div className="page-fade-in">
            <BudgetDashboard onNavigate={() => handleNavClick("rentals")} />
            <TravelHighlights />
            <Stats />
            <FeaturedDestinations />
            <Testimonials id="testimonials" />
            <FAQ />
          </div>
        ) : (
          <div className="page-fade-in">
            <RentalPage onNavigateBack={() => handleNavClick("dashboard")} />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
