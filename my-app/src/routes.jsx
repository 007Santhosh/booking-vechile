import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Register from './pages/Register';
import Schedule from './pages/Schedule';
import Status from './pages/Status';

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/register" element={<Register />} />
    <Route path="/schedule" element={<Schedule />} />
    <Route path="/status" element={<Status />} />
  </Routes>
);

export default AppRoutes;
