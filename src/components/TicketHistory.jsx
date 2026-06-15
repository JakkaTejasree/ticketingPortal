import React, { useEffect, useState } from "react";
import axios from "axios";

function TicketHistory() {

  const [tickets, setTickets] = useState([]);

  useEffect(() => {

    axios
      .get("http://localhost:8001/tickets/all")
      .then((res) => {

        const closedTickets = res.data.filter(
          (ticket) =>
            ticket.status === "Closed" ||
            ticket.status === "CLOSED"
        );

        setTickets(closedTickets);

      })
      .catch((err) => {
        console.log(err);
      });

  }, []);

  return (

    <div style={{ padding: "20px" }}>

      <h1>Ticket History</h1>

      <table border="1" width="100%" cellPadding="10">

        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Category</th>
            <th>Priority</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>

          {tickets.length > 0 ? (

            tickets.map((ticket) => (
              <tr key={ticket.ticketid}>
                <td>{ticket.ticketid}</td>
                <td>{ticket.title}</td>
                <td>{ticket.category}</td>
                <td>{ticket.priority}</td>
                <td>{ticket.status}</td>
              </tr>
            ))

          ) : (

            <tr>
              <td colSpan="5" align="center">
                No closed tickets found
              </td>
            </tr>

          )}

        </tbody>

      </table>

    </div>
  );
}

export default TicketHistory;