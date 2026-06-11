import {
  Wallet,
  MapPinned,
  UtensilsCrossed,
  UsersRound,
  Route,
  ShieldCheck,
} from "lucide-react";

export default function TravelHighlights() {
  const highlights = [
    {
      icon: Wallet,
      title: "Budget Planner",
      text: "Set a daily cap, compare stay and ride costs, and see hidden expenses before you book.",
      tag: "Smart spending",
    },
    {
      icon: MapPinned,
      title: "Free & Cheap Gems",
      text: "Discover scenic viewpoints, local museums, and low-cost places to explore in each destination.",
      tag: "Local discovery",
    },
    {
      icon: UtensilsCrossed,
      title: "Affordable Eateries",
      text: "Find street food markets, budget cafes, and neighborhood spots with average meal prices.",
      tag: "Food guide",
    },
    {
      icon: Route,
      title: "Multi-Route Planner",
      text: "Compare buses, trains, and rides side by side to choose the cheapest and smartest route.",
      tag: "Travel options",
    },
    {
      icon: UsersRound,
      title: "Group Splitter",
      text: "Divide shared costs for stays, fuel, and activities with an easy trip-sharing overview.",
      tag: "Group trips",
    },
    {
      icon: ShieldCheck,
      title: "Travel Safety",
      text: "Access verified stays, vehicle checks, and support resources for a smoother journey.",
      tag: "Peace of mind",
    },
  ];

  return (
    <section className="feature-spotlight-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Built for Budget-Friendly Travelers</h2>
          <p className="section-subtitle">
            Add the practical travel tools that make trip planning easier,
            cheaper, and more enjoyable.
          </p>
        </div>

        <div className="feature-grid">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <article key={index} className="feature-card">
                <div className="feature-icon-badge">
                  <Icon size={22} />
                </div>
                <p className="feature-tag">{item.tag}</p>
                <h3>{item.title}</h3>
                <p className="feature-text">{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
