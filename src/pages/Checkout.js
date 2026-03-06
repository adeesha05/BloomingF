import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Checkout.css';

function Checkout() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    guestCheckout: false,
    recipientName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    specialInstructions: '',
    shippingMethod: 'standard',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    billingSameAsDelivery: true,
    billingAddress: '',
    billingCity: '',
    billingState: '',
    billingZip: '',
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Order placed successfully! You will receive a confirmation email shortly.');
    navigate('/');
  };

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <h1>Checkout</h1>

        {/* Progress Steps */}
        <div className="checkout-progress">
          <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>
            <span className="step-number">1</span>
            <span className="step-label">Contact</span>
          </div>
          <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>
            <span className="step-number">2</span>
            <span className="step-label">Delivery</span>
          </div>
          <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
            <span className="step-number">3</span>
            <span className="step-label">Shipping</span>
          </div>
          <div className={`progress-step ${step >= 4 ? 'active' : ''}`}>
            <span className="step-number">4</span>
            <span className="step-label">Payment</span>
          </div>
          <div className={`progress-step ${step >= 5 ? 'active' : ''}`}>
            <span className="step-number">5</span>
            <span className="step-label">Billing</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="checkout-form">
          {/* Step 1: Contact Info */}
          {step === 1 && (
            <div className="checkout-step">
              <h2>Contact Information</h2>
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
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
                <label>
                  <input
                    type="checkbox"
                    name="guestCheckout"
                    checked={formData.guestCheckout}
                    onChange={handleInputChange}
                  />
                  Continue as guest (no account required)
                </label>
              </div>
              <div className="step-buttons">
                <button type="button" className="btn btn-secondary" onClick={handleNext}>
                  Next: Delivery Address
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Delivery Address */}
          {step === 2 && (
            <div className="checkout-step">
              <h2>Delivery Address</h2>
              <div className="form-group">
                <label htmlFor="recipientName">Recipient Name *</label>
                <input
                  type="text"
                  id="recipientName"
                  name="recipientName"
                  value={formData.recipientName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="address">Street Address *</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="city">City *</label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="state">State *</label>
                  <input
                    type="text"
                    id="state"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="zipCode">Zip Code *</label>
                  <input
                    type="text"
                    id="zipCode"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    required
                    maxLength="5"
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="specialInstructions">Special Instructions</label>
                <textarea
                  id="specialInstructions"
                  name="specialInstructions"
                  value={formData.specialInstructions}
                  onChange={handleInputChange}
                  placeholder="Gate code, apartment number, leave at front desk, etc."
                  rows={3}
                />
              </div>
              <div className="step-buttons">
                <button type="button" className="btn btn-outline" onClick={handleBack}>
                  Back
                </button>
                <button type="button" className="btn btn-secondary" onClick={handleNext}>
                  Next: Shipping Method
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Shipping Method */}
          {step === 3 && (
            <div className="checkout-step">
              <h2>Shipping Method</h2>
              <div className="shipping-options">
                <label className="shipping-option">
                  <input
                    type="radio"
                    name="shippingMethod"
                    value="standard"
                    checked={formData.shippingMethod === 'standard'}
                    onChange={handleInputChange}
                  />
                  <div className="shipping-option-content">
                    <span className="shipping-name">Standard Delivery</span>
                    <span className="shipping-price">$10</span>
                    <span className="shipping-desc">Next day delivery (9 AM - 8 PM)</span>
                  </div>
                </label>
                <label className="shipping-option">
                  <input
                    type="radio"
                    name="shippingMethod"
                    value="rush"
                    checked={formData.shippingMethod === 'rush'}
                    onChange={handleInputChange}
                  />
                  <div className="shipping-option-content">
                    <span className="shipping-name">Rush Delivery</span>
                    <span className="shipping-price">$25</span>
                    <span className="shipping-desc">Same day delivery within 2 hours</span>
                  </div>
                </label>
              </div>
              <div className="step-buttons">
                <button type="button" className="btn btn-outline" onClick={handleBack}>
                  Back
                </button>
                <button type="button" className="btn btn-secondary" onClick={handleNext}>
                  Next: Payment
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Payment */}
          {step === 4 && (
            <div className="checkout-step">
              <h2>Payment Information</h2>
              <div className="payment-methods">
                <button type="button" className="payment-method-btn">
                  <span>💳</span> Credit Card
                </button>
                <button type="button" className="payment-method-btn">
                  <span>📱</span> PayPal
                </button>
                <button type="button" className="payment-method-btn">
                  <span>🍎</span> Apple Pay
                </button>
              </div>
              <div className="form-group">
                <label htmlFor="cardNumber">Card Number *</label>
                <input
                  type="text"
                  id="cardNumber"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  placeholder="1234 5678 9012 3456"
                  maxLength="19"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="cardName">Name on Card *</label>
                <input
                  type="text"
                  id="cardName"
                  name="cardName"
                  value={formData.cardName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="expiryDate">Expiry Date *</label>
                  <input
                    type="text"
                    id="expiryDate"
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={handleInputChange}
                    placeholder="MM/YY"
                    maxLength="5"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="cvv">CVV *</label>
                  <input
                    type="text"
                    id="cvv"
                    name="cvv"
                    value={formData.cvv}
                    onChange={handleInputChange}
                    placeholder="123"
                    maxLength="4"
                    required
                  />
                </div>
              </div>
              <div className="step-buttons">
                <button type="button" className="btn btn-outline" onClick={handleBack}>
                  Back
                </button>
                <button type="button" className="btn btn-secondary" onClick={handleNext}>
                  Next: Billing Address
                </button>
              </div>
            </div>
          )}

          {/* Step 5: Billing Address */}
          {step === 5 && (
            <div className="checkout-step">
              <h2>Billing Address</h2>
              <div className="form-group">
                <label>
                  <input
                    type="checkbox"
                    name="billingSameAsDelivery"
                    checked={formData.billingSameAsDelivery}
                    onChange={handleInputChange}
                  />
                  Same as delivery address
                </label>
              </div>
              {!formData.billingSameAsDelivery && (
                <>
                  <div className="form-group">
                    <label htmlFor="billingAddress">Street Address *</label>
                    <input
                      type="text"
                      id="billingAddress"
                      name="billingAddress"
                      value={formData.billingAddress}
                      onChange={handleInputChange}
                      required={!formData.billingSameAsDelivery}
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="billingCity">City *</label>
                      <input
                        type="text"
                        id="billingCity"
                        name="billingCity"
                        value={formData.billingCity}
                        onChange={handleInputChange}
                        required={!formData.billingSameAsDelivery}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="billingState">State *</label>
                      <input
                        type="text"
                        id="billingState"
                        name="billingState"
                        value={formData.billingState}
                        onChange={handleInputChange}
                        required={!formData.billingSameAsDelivery}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="billingZip">Zip Code *</label>
                      <input
                        type="text"
                        id="billingZip"
                        name="billingZip"
                        value={formData.billingZip}
                        onChange={handleInputChange}
                        required={!formData.billingSameAsDelivery}
                        maxLength="5"
                      />
                    </div>
                  </div>
                </>
              )}
              <div className="step-buttons">
                <button type="button" className="btn btn-outline" onClick={handleBack}>
                  Back
                </button>
                <button type="submit" className="btn btn-primary btn-large">
                  Place Order
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default Checkout;

