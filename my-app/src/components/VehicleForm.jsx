import React, { useState } from 'react';

const VehicleForm = () => {
  const [vehicle, setVehicle] = useState({
    owner: '',
    model: '',
    plate: ''
  });

  const handleChange = e => {
    setVehicle({ ...vehicle, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    alert('Vehicle Registered!');
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input type="text" name="owner" placeholder="Owner Name" onChange={handleChange} />
      <input type="text" name="model" placeholder="Vehicle Model" onChange={handleChange} />
      <input type="text" name="plate" placeholder="License Plate" onChange={handleChange} />
      <button type="submit">Register Vehicle</button>
    </form>
  );
};

export default VehicleForm;
