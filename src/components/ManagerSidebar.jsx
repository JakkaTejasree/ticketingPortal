import { Link } from "react-router-dom";

export default function ManagerSidebar() {
  return (
    <div className="sidebar">
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/assigned">Assigned Tickets</Link>
      <Link to="/history">Ticket History</Link>
      <Link to="/search">Smart Search</Link>
      <Link to="/profile">Profile</Link>
    </div>
  );
}