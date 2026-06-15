import { Link } from "react-router-dom";

export default function UserSidebar() {
  return (
    <div className="sidebar">
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/create-ticket">Create Ticket</Link>
      <Link to="/mytickets">My Tickets</Link>
      <Link to="/profile">Profile</Link>
    </div>
  );
}