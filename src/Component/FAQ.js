import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const faqs = [
  {
    question: "💎 What types of jewelry do you offer?",
    answer: "We specialize in a wide range of traditional and modern jewelry including bangles, chains, necklaces, earrings, anklets, and more. All are handcrafted with attention to detail and quality."
  },
  {
    question: "🛒 How do I place an order?",
    answer: "Simply click the 'Buy Now' button under any jewelry item. Fill in the order form with your name, address, payment method, and quantity. Once you click 'Place Your Order', your request will be processed immediately."
  },
  {
    question: "💳 What payment methods are accepted?",
    answer: "We accept UPI, Google Pay, PhonePe, Net Banking, Credit/Debit Cards, and Cash on Delivery (available in select areas)."
  },
  {
    question: "🚚 How long will it take to receive my order?",
    answer: "After placing your order, you can expect delivery within 3–5 working days for major cities in India. Rural areas may take 5–7 days."
  },
  {
    question: "🔄 What is your return policy?",
    answer: "You can return any unused product within 7 days of delivery. Please ensure the item is in original condition with tags. Customized orders are not eligible for return."
  },
  {
    question: "🎁 Do you offer gift packaging?",
    answer: "Yes! You can select gift packaging during checkout. We offer premium boxes, ribbons, and a personalized note upon request."
  },
  {
    question: "📦 How is my jewelry packaged?",
    answer: "Every piece is safely packed in a tamper-proof box, with cushioning and a microfiber cloth. Invoices and authentication certificates (if any) are also included."
  },
  {
    question: "🧾 Will I receive an invoice and certificate?",
    answer: "Yes, we provide an invoice with every purchase. For gold and precious items, we also offer authenticity certificates where applicable."
  },
  {
    question: "📞 How can I contact you for support?",
    answer: "You can contact us through the 'Contact Us' page. Or email us at: support@luxuriousjewel.com / Call us: +91-9876543210 (Mon-Sat, 9AM - 7PM)."
  },
];

const FAQ = () => {
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">❓ Frequently Asked Questions</h2>
      <div className="accordion" id="faqAccordion">
        {faqs.map((faq, index) => (
          <div className="accordion-item mb-2" key={index}>
            <h2 className="accordion-header" id={`heading${index}`}>
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#collapse${index}`}
                aria-expanded="false"
                aria-controls={`collapse${index}`}
              >
                {faq.question}
              </button>
            </h2>
            <div
              id={`collapse${index}`}
              className="accordion-collapse collapse"
              aria-labelledby={`heading${index}`}
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body">
                {faq.answer}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;