import React, { useState } from 'react';
import './Jewel.css'; // Reuse existing styles

const BuyNow = () => {
  const [formData, setFormData] = useState({
    customerName: '',
    address: '',
    paymentMode: '',
    productName: '',
    productPrice: '',
    quantity: ''
  });

  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccessMsg('✅ Order placed successfully!');
    setFormData({
      customerName: '',
      address: '',
      paymentMode: '',
      productName: '',
      productPrice: '',
      quantity: ''
    });

    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">🛍️ Buy Now</h2>
      <form onSubmit={handleSubmit} className="card p-4 shadow" style={{ maxWidth: '600px', margin: 'auto' }}>
        <div className="mb-3">
          <label className="form-label">Customer Name</label>
          <input type="text" name="customerName" value={formData.customerName} onChange={handleChange} className="form-control" required />
        </div>

        <div className="mb-3">
          <label className="form-label">Customer Address</label>
          <textarea name="address" value={formData.address} onChange={handleChange} className="form-control" rows="2" required />
        </div>

        <div className="mb-3">
          <label className="form-label">Payment Mode</label>
          <select name="paymentMode" value={formData.paymentMode} onChange={handleChange} className="form-control" required>
            <option value="">Select Mode</option>
            <option value="UPI">UPI</option>
            <option value="Net Banking">Net Banking</option>
            <option value="Card Payment">Card Payment</option>
            <option value="Cash on Delivery">Cash on Delivery</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Product Name</label>
          <input type="text" name="productName" value={formData.productName} onChange={handleChange} className="form-control" required />
        </div>

        <div className="mb-3">
          <label className="form-label">Product Price</label>
          <input type="number" name="productPrice" value={formData.productPrice} onChange={handleChange} className="form-control" required />
        </div>

        <div className="mb-3">
          <label className="form-label">Product Quantity</label>
          <input type="number" name="quantity" value={formData.quantity} onChange={handleChange} className="form-control" required />
        </div>

        <button type="submit" className="btn btn-dark w-100">Place Order</button>

        {successMsg && <div className="alert alert-success mt-3 text-center">{successMsg}</div>}
      </form>
    </div>
  );
};

export default BuyNow;