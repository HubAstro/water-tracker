import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as api from '../services/api';
import Pagination from '../components/Pagination';

function DashboardPage() {
  const [page, setPage] = useState({ content: [], totalPages: 0, number: 0 });
  const [quantity, setQuantity] = useState('');
  const [error, setError] = useState('');
  const [diff, setDiff] = useState({ start: '', end: '', total: null });

  const fetchIntakes = async (currentPage = 0) => {
    try {
      const response = await api.getIntakes(currentPage, 5); // 5 items per page
      setPage(response.data);
    } catch (err) {
      console.error('Failed to fetch intakes:', err);
    }
  };

  useEffect(() => {
    fetchIntakes();
  }, []);

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.addIntake({ quantity: Number(quantity) });
      setQuantity('');
      fetchIntakes(); // Refresh the list to show the new entry
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add intake.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      await api.deleteIntake(id);
      fetchIntakes(page.number); // Refresh the list on the current page
    }
  };

  const handleCalculateDiff = async (e) => {
    e.preventDefault();
    try {
      const response = await api.getDifference(diff.start, diff.end);
      setDiff({ ...diff, total: response.data.totalIntake });
    } catch (err) {
      console.error('Failed to calculate difference:', err);
    }
  };

  return (
    <div>
      <h2>Dashboard</h2>

      <div className="form-card">
        <h3>Log Today's Water Intake</h3>
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={handleAddSubmit}>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="Quantity in ml"
            required
          />
          <button type="submit">Add Entry</button>
        </form>
      </div>
      
      <div className="form-card">
        <h3>Calculate Total Intake</h3>
        <form onSubmit={handleCalculateDiff} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <input type="date" value={diff.start} onChange={e => setDiff({ ...diff, start: e.target.value })} required />
          <span>to</span>
          <input type="date" value={diff.end} onChange={e => setDiff({ ...diff, end: e.target.value })} required />
          <button type="submit">Calculate</button>
        </form>
        {diff.total !== null && <p style={{marginTop: '1rem', fontSize: '1.2rem'}}>Total Intake: <strong>{diff.total} ml</strong></p>}
      </div>

      <div className="list-card">
        <h3>Your Intake History</h3>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Quantity (ml)</th>
              <th>Added Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {page.content.map((intake) => (
              <tr key={intake.id}>
                <td>{new Date(intake.date).toLocaleDateString()}</td>
                <td>{intake.quantity}</td>
                <td>{new Date(intake.addedTime).toLocaleTimeString()}</td>
                <td>
                  <Link to={`/edit/${intake.id}`} style={{marginRight: '10px'}}>Edit</Link>
                  <button onClick={() => handleDelete(intake.id)} style={{background: 'none', color: 'var(--danger-color)', padding: 0}}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Pagination
          currentPage={page.number}
          totalPages={page.totalPages}
          onPageChange={fetchIntakes}
        />
      </div>
    </div>
  );
}

export default DashboardPage;