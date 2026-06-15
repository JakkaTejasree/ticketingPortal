import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import './index.css';

import App from './App.jsx';
import Home from './components/Home.jsx';
import AllTickets from './components/AllTickets.jsx';
import Dashboard from './components/Dashboard.jsx';
import Reports from './components/Reports.jsx';
import SmartSearch from './components/SmartSearch.jsx';
import TicketHistory from './components/TicketHistory.jsx';
import CreateTicket from './components/CreateTicket.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/home" element={<Home />} />
      <Route path="/alltickets" element={<AllTickets />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/smartsearch" element={<SmartSearch />} />
      <Route path="/history" element={<TicketHistory />} />
      <Route path="/tickets" element={<CreateTicket />} />
    </Routes>
  </BrowserRouter>
);