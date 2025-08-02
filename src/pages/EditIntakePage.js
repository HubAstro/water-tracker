import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import * as api from '../services/api';

function EditIntakePage() {
  const [quantity, setQuantity] = useState('');
  const { id } = useParams(); // Gets the 'id' from the URL (e.g., /edit/123)
  const navigate = useNavigate();

  useEffect(() => {
    const fetchIntake = async () => {
      try {
        const response = await api.getIntakeById(id);
        setQuantity(response.data.quantity);
      } catch (err) {
        console.error('Failed to fetch intake details:', err);
      }
    };
    fetchIntake();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.updateIntake(id, { quantity: Number(quantity) });
      navigate('/dashboard'); // Go back to dashboard after successful update
    } catch (err) {
      console.error('Failed to update intake:', err);
    }
  };

  return (
    <div className="form-card">
      <h2>Edit Water Intake</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="quantity">Quantity (ml)</label>
        <input
          id="quantity"
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
        />
        <button type="submit">Update Entry</button>
      </form>
    </div>
  );
}

export default EditIntakePage;