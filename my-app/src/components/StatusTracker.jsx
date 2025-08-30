import React, { useState } from 'react';

const StatusTracker = () => {
  const [plate, setPlate] = useState('');
  const [status, setStatus] = useState(null);

  const handleSubmit = e => {
    e.preventDefault();
    setStatus('In Progress'); // Dummy data
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="form">
        <input type="text" placeholder="License Plate" value={plate} onChange={e => setPlate(e.target.value)} />
        <button type="submit">Check Status</button>
      </form>
      {status && <p>Service Status: {status}</p>}
    </div>
  );
};

export default StatusTracker;
