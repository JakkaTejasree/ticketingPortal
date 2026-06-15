import React, { useEffect, useState } from 'react';
import { callApi, apibaseurl } from '../lib';

const MyTickets = () => {

    const [tickets, setTickets] = useState([]);

    useEffect(() => {
        callApi(
            "GET",
            apibaseurl + "/tickets/mytickets",
            null,
            null,
            responseHandler
        );
    }, []);

    function responseHandler(res){
        if(res.code === 200){
            setTickets(res.data);
        }
    }

    return (
        <div>
            <h1>My Tickets</h1>

            <table border="1" width="100%">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Category</th>
                        <th>Priority</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {tickets.map((t, index) => (
                        <tr key={index}>
                            <td>{t.title}</td>
                            <td>{t.category}</td>
                            <td>{t.priority}</td>
                            <td>{t.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default MyTickets;