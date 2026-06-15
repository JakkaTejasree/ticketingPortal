import React, { useEffect, useState } from "react";
import axios from "axios";

function AssignedTickets() {

  const [tickets, setTickets] = useState([]);

  useEffect(() => {

    axios
      .get("http://localhost:8080/tickets/assigned/3")
      .then((res) => {
        setTickets(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);

  return (

    <div style={{ padding: "20px" }}>

      <h1>Assigned Tickets</h1>

      <table border="1" width="100%" cellPadding="10">

        <thead>
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th>Priority</th>
          </tr>
        </thead>

        <tbody>

          {tickets.map((ticket) => (

            <tr key={ticket.ticketid}>
              <td>{ticket.title}</td>
              <td>{ticket.status}</td>
              <td>{ticket.priority}</td>
            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default AssignedTickets;