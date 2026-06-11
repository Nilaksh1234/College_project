import { useState } from "react";
import { Clock, Users } from "lucide-react";

export default function FeaturedDestinations() {
  const [hoveredDest, setHoveredDest] = useState(null);

  const destinations = [
    {
      id: 1,
      name: "Manali",
      description: "The adventure capital of Himachal Pradesh",
      image: "/public/manali.jpg",
      duration: "3-5 days",
      popularity: "Very Popular",
      bestFor: "Adventure Seekers",
      highlights: ["Rohtang Pass", "Solang Valley", "Hadimba Temple"],
    },
    {
      id: 1,
      name: "Manali",
      description: "The adventure capital of Himachal Pradesh",
      image: "/public/manali.jpg",
      duration: "3-5 days",
      popularity: "Very Popular",
      bestFor: "Adventure Seekers",
      highlights: ["Rohtang Pass", "Solang Valley", "Hadimba Temple"],
    },
    {
      id: 1,
      name: "Manali",
      description: "The adventure capital of Himachal Pradesh",
      image: "/public/manali.jpg",
      duration: "3-5 days",
      popularity: "Very Popular",
      bestFor: "Adventure Seekers",
      highlights: ["Rohtang Pass", "Solang Valley", "Hadimba Temple"],
    },
    {
      id: 1,
      name: "Manali",
      description: "The adventure capital of Himachal Pradesh",
      image: "/public/manali.jpg",
      duration: "3-5 days",
      popularity: "Very Popular",
      bestFor: "Adventure Seekers",
      highlights: ["Rohtang Pass", "Solang Valley", "Hadimba Temple"],
    },
    {
      id: 1,
      name: "Manali",
      description: "The adventure capital of Himachal Pradesh",
      image: "/public/manali.jpg",
      duration: "3-5 days",
      popularity: "Very Popular",
      bestFor: "Adventure Seekers",
      highlights: ["Rohtang Pass", "Solang Valley", "Hadimba Temple"],
    },
    {
      id: 1,
      name: "Manali",
      description: "The adventure capital of Himachal Pradesh",
      image: "/public/manali.jpg",
      duration: "3-5 days",
      popularity: "Very Popular",
      bestFor: "Adventure Seekers",
      highlights: ["Rohtang Pass", "Solang Valley", "Hadimba Temple"],
    },
    {
      id: 2,
      name: "Shimla",
      description: "Historic hill station with charming colonial architecture",
      image: "/public/shimal.webp",
      duration: "2-3 days",
      popularity: "Popular",
      bestFor: "Couples & Families",
      highlights: ["Ridge Walk", "Kali Bari Temple", "Mall Road"],
    },
    {
      id: 3,
      name: "Spiti Valley",
      description: "Remote desert landscape with ancient monasteries",
      image: "/public/spiti.webp",
      duration: "5-7 days",
      popularity: "Trending",
      bestFor: "Explorers",
      highlights: ["Kaza", "Tabo Monastery", "Dhankar Lake"],
    },
    {
      id: 4,
      name: "Kinnaur",
      description: "Scenic valley known for apples and mountain views",
      image: "/public/kinnaur.webp",
      duration: "3-4 days",
      popularity: "Hidden Gem",
      bestFor: "Nature Lovers",
      highlights: ["Kinner Kailash", "Sangla Valley", "Chitkul"],
    },
  ];

  return (
    <section id="destinations" className="destinations-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Featured Destinations</h2>
          <p className="section-subtitle">
            Explore the most breathtaking locations in the Himalayas
          </p>
        </div>

        <div className="destinations-grid">
          {destinations.map((dest) => (
            <div
              key={dest.id}
              className="destination-card"
              onMouseEnter={() => setHoveredDest(dest.id)}
              onMouseLeave={() => setHoveredDest(null)}
            >
              <div className="dest-image-wrapper">
                {/* FIX: Changed from a text div to an actual img tag */}
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="dest-card-image"
                />
                <div className="dest-overlay">
                  <button className="explore-btn">Explore Now</button>
                </div>
              </div>

              <div className="dest-content">
                <div className="dest-header">
                  <h3 className="dest-name">{dest.name}</h3>
                  <div className="dest-badge">{dest.popularity}</div>
                </div>

                <p className="dest-description">{dest.description}</p>

                <div className="dest-meta">
                  <div className="meta-item">
                    <Clock size={14} />
                    <span>{dest.duration}</span>
                  </div>
                  <div className="meta-item">
                    <Users size={14} />
                    <span>{dest.bestFor}</span>
                  </div>
                </div>

                {hoveredDest === dest.id && (
                  <div className="dest-highlights">
                    <div className="highlights-title">Must See:</div>
                    <div className="highlights-list">
                      {dest.highlights.map((highlight, idx) => (
                        <span key={idx} className="highlight-tag">
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
