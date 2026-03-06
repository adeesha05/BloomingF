import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    orderNumber: '',
    message: '',
  });
  const [openFaq, setOpenFaq] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We\'ll get back to you within 24 hours.');
    setFormData({ name: '', email: '', orderNumber: '', message: '' });
  };

  const faqs = [
    {
      question: 'Do you deliver on Sundays?',
      answer: 'We currently deliver Monday through Saturday. Sunday delivery may be available for special occasions with advance notice. Please contact us to discuss your needs.',
    },
    {
      question: 'What if the recipient isn\'t home?',
      answer: 'Our delivery drivers will attempt to contact the recipient. If no one is available, we\'ll leave the flowers in a safe location (if specified) or return to attempt delivery the next day. We\'ll always call to coordinate.',
    },
    {
      question: 'How far in advance should I order?',
      answer: 'For same-day delivery, please order before 2 PM. For special occasions or large orders, we recommend ordering at least 2-3 days in advance to ensure availability.',
    },
    {
      question: 'Can I customize an arrangement?',
      answer: 'Absolutely! We offer custom arrangements for any occasion. Please contact us with your preferences, color scheme, and budget, and we\'ll create something special just for you.',
    },
    {
      question: 'What is your return policy?',
      answer: 'We guarantee your flowers will stay fresh for 7 days. If you\'re not satisfied with the quality or freshness, contact us within 48 hours and we\'ll replace them at no cost.',
    },
    {
      question: 'Do you offer subscription services?',
      answer: 'Yes! We offer weekly, bi-weekly, and monthly flower subscriptions. Subscribers receive a 15% discount and can customize their delivery preferences. Contact us to set up a subscription.',
    },
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <h1>Contact & Support</h1>
        <p>We're here to help with any questions or concerns</p>
      </div>

      <div className="contact-container">
        {/* Contact Info Grid */}
        <section className="contact-info">
          <div className="info-card">
            <div className="info-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
            </div>
            <h3>Phone</h3>
            <p className="info-large">(555) 123-4567</p>
            <p className="info-small">Mon-Sat: 8 AM - 8 PM</p>
          </div>

          <div className="info-card">
            <div className="info-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </div>
            <h3>Email</h3>
            <p className="info-large">hello@blooming.com</p>
            <p className="info-small">We respond within 24 hours</p>
          </div>

          <div className="info-card">
            <div className="info-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
            </div>
            <h3>Address</h3>
            <p className="info-large">123 Flower Street</p>
            <p className="info-small">Garden City, NY 11530</p>
          </div>
        </section>

        {/* Google Map Embed */}
        <section className="contact-map">
          <h2>Find Us</h2>
          <div className="map-container">
            <iframe
              title="Blooming Florist Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.184133389882!2d-73.63625968459418!3d40.728513979327!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c27e8d8f5b5b5b%3A0x5b5b5b5b5b5b5b5b!2sGarden%20City%2C%20NY!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </section>

        {/* Contact Form */}
        <section className="contact-form-section">
          <h2>Send Us a Message</h2>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="orderNumber">Order Number (Optional)</label>
              <input
                type="text"
                id="orderNumber"
                name="orderNumber"
                value={formData.orderNumber}
                onChange={handleInputChange}
                placeholder="If you have an existing order"
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={6}
                required
                placeholder="How can we help you?"
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary btn-large">
              Send Message
            </button>
          </form>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item">
                <button
                  className={`faq-question ${openFaq === index ? 'open' : ''}`}
                  onClick={() => toggleFaq(index)}
                >
                  <span>{faq.question}</span>
                  <span className="faq-icon">{openFaq === index ? '−' : '+'}</span>
                </button>
                {openFaq === index && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Contact;

