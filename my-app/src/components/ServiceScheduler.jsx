import React, { useState } from 'react';

const ServiceScheduler = () => {
  const [service, setService] = useState({
    plate: '',
    date: '',
    time: ''
  });

  const handleChange = e => {
    setService({ ...service, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    alert('Service Scheduled!');
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input type="text" name="plate" placeholder="License Plate" onChange={handleChange} />
      <input type="date" name="date" onChange={handleChange} />
      <input type="time" name="time" onChange={handleChange} />
      <button type="submit">Schedule</button>
    </form>
  );
};

export default ServiceScheduler;
