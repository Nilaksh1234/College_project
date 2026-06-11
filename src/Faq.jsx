import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      id: 1,
      question: "How do I book a vehicle?",
      answer:
        "Browse our Vehicle Rentals section, select your preferred vehicle, click 'Book Now', fill in your details, and confirm your booking. You'll receive a confirmation email with all the details within minutes.",
    },
    {
      id: 2,
      question: "What documents do I need for rental?",
      answer:
        "You'll need a valid driving license, ID proof (Aadhar/Passport), and a credit card for deposit. For international travelers, an international driving permit is required. We accept both Indian and foreign licenses.",
    },
    {
      id: 3,
      question: "What's your cancellation policy?",
      answer:
        "Cancellations made 24 hours before booking are fully refunded. Cancellations within 24 hours will have a 20% deduction. No-shows will forfeit the entire booking amount. Special offers may have different cancellation terms.",
    },
    {
      id: 4,
      question: "Do you provide insurance with rentals?",
      answer:
        "Yes! Basic insurance is included with all rentals. We also offer premium coverage options for an additional fee that covers comprehensive damage, theft, and third-party liability.",
    },
    {
      id: 5,
      question: "Can I extend my rental period?",
      answer:
        "Absolutely! If your selected vehicle is available, you can extend your rental directly through our app or by contacting support. Extended periods may have different rates.",
    },
    {
      id: 6,
      question: "What should I do in case of an emergency?",
      answer:
        "Our 24/7 support team is always available. Call our emergency hotline at +91 98765 43210 or email us at emergency@travelwise.com. We'll provide immediate roadside assistance and vehicle replacement if needed.",
    },
    {
      id: 7,
      question: "How accurate is the budget dashboard?",
      answer:
        "The budget dashboard tracks all your expenses including vehicle rental, fuel, food, and other costs. You can manually add expenses, and we calculate totals, per-person costs, and remaining budget in real-time.",
    },
    {
      id: 8,
      question: "Are pets allowed in rental vehicles?",
      answer:
        "Pets are allowed in most of our vehicles with prior notice. A pet deposit of ₹500 is required. Please mention your pet when booking so we can assign a suitable vehicle.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Find answers to common questions about Travel Wise
          </p>
        </div>

        <div className="faq-container">
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div key={faq.id} className="faq-item">
                <button
                  className={`faq-question ${openIndex === index ? "open" : ""}`}
                  onClick={() => toggleFAQ(index)}
                >
                  <div className="faq-icon">
                    <HelpCircle size={20} />
                  </div>
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={20}
                    className={`chevron ${openIndex === index ? "rotated" : ""}`}
                  />
                </button>

                {openIndex === index && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="faq-side-card">
            <div className="side-card-icon">🎯</div>
            <h3>Still have questions?</h3>
            <p>
              Can't find the answer you're looking for? Our support team is
              ready to help.
            </p>
            <button className="contact-support-btn">Contact Support</button>
            <div className="support-info">
              <div className="support-item">
                <span className="support-emoji">📧</span>
                <span>support@travelwise.com</span>
              </div>
              <div className="support-item">
                <span className="support-emoji">📞</span>
                <span>+91 98765 43210</span>
              </div>
              <div className="support-item">
                <span className="support-emoji">⏰</span>
                <span>24/7 Available</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
