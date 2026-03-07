import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-page">
      {/* Hero Image */}
      <section className="about-hero">
        <img src="/Images/bunch3.jpg" alt="Our florist shop" />
        <div className="about-hero-overlay">
          <h1>Our Story</h1>
        </div>
      </section>

      {/* Our Story */}
      <section className="about-story">
        <div className="about-container">
          <h2>Welcome to Blooming</h2>
          <div className="story-content">
            <p>
              Blooming was founded in 2015 with a simple mission: to bring the beauty and joy
              of fresh flowers into every home and celebration. What started as a small family
              business has grown into a trusted name in floral arrangements, but we've never
              lost sight of our roots.
            </p>
            <p>
              Our founder, Sarah Johnson, began her journey as a passionate gardener who
              discovered her love for floral design while creating arrangements for friends
              and family. After years of perfecting her craft, she opened Blooming with the
              vision of making premium floral arrangements accessible to everyone.
            </p>
            <p>
              Today, our team of expert florists hand-crafts each arrangement with the same
              care and attention to detail that Sarah brought to her very first bouquet. We
              believe that flowers have the power to express emotions, celebrate milestones,
              and bring comfort during difficult times.
            </p>
          </div>
        </div>
      </section>

      {/* Sourcing */}
      <section id="sourcing" className="about-sourcing">
        <div className="about-container">
          <h2>Where Our Flowers Come From</h2>
          <div className="sourcing-content">
            <div className="sourcing-item">
              <div className="sourcing-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                  <path d="M2 17l10 5 10-5"></path>
                  <path d="M2 12l10 5 10-5"></path>
                </svg>
              </div>
              <h3>Local Growers</h3>
              <p>
                We partner with local farms within 50 miles of our shop to ensure the freshest
                blooms possible. Supporting local growers also helps reduce our carbon footprint
                and strengthens our community.
              </p>
            </div>
            <div className="sourcing-item">
              <div className="sourcing-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
              <h3>Sustainable Practices</h3>
              <p>
                All our partner farms follow sustainable growing practices. We prioritize
                eco-friendly packaging and work towards zero-waste operations. We're committed
                to protecting the environment for future generations.
              </p>
            </div>
            <div className="sourcing-item">
              <div className="sourcing-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </div>
              <h3>Quality Guarantee</h3>
              <p>
                Every stem is inspected upon arrival at our shop. We only use flowers that meet
                our strict quality standards. If your flowers don't stay fresh for at least
                7 days, we'll replace them at no cost to you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="about-team">
        <div className="about-container">
          <h2>Meet the Team</h2>
          <div className="team-grid">
            <div className="team-member">
              <div className="team-image">
                <img src="/Images/main3.jpg" alt="Sarah Johnson" />
              </div>
              <h3>Sarah Johnson</h3>
              <p className="team-role">Founder & Lead Florist</p>
              <p className="team-bio">
                With over 15 years of experience in floral design, Sarah brings creativity
                and passion to every arrangement. She holds certifications from the American
                Institute of Floral Designers.
              </p>
            </div>
            <div className="team-member">
              <div className="team-image">
                <img src="/Images/lily.jpg" alt="Emily Chen" />
              </div>
              <h3>Emily Chen</h3>
              <p className="team-role">Senior Florist</p>
              <p className="team-bio">
                Emily specializes in wedding arrangements and large-scale events. Her attention
                to detail and artistic vision have made her a favorite among our bridal clients.
              </p>
            </div>
            <div className="team-member">
              <div className="team-image">
                <img src="/Images/14.png" alt="Michael Rodriguez" />
              </div>
              <h3>Michael Rodriguez</h3>
              <p className="team-role">Floral Designer</p>
              <p className="team-bio">
                Michael's modern and minimalist approach to floral design has earned him
                recognition in several design competitions. He loves experimenting with
                unique color combinations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="about-values">
        <div className="about-container">
          <h2>Our Values</h2>
          <div className="values-list">
            <div className="value-item">
              <h3>Quality First</h3>
              <p>We never compromise on the quality of our flowers or arrangements.</p>
            </div>
            <div className="value-item">
              <h3>Customer Care</h3>
              <p>Your satisfaction is our top priority. We're here to help every step of the way.</p>
            </div>
            <div className="value-item">
              <h3>Sustainability</h3>
              <p>We're committed to eco-friendly practices and supporting local communities.</p>
            </div>
            <div className="value-item">
              <h3>Creativity</h3>
              <p>Each arrangement is a unique work of art, crafted with care and creativity.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;

